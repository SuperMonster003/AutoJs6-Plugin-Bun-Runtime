# -*- coding: utf-8 -*-
"""Generate localized README and CHANGELOG artifacts from JSON sources.

Source of truth:
  .readme/common.json              language-neutral facts (URLs, IDs, limits)
  .readme/lang_<code>.json         localized README copy and the instruction_* keys (10 languages)
  .readme/template_readme.md       README skeleton with {{ placeholder }} slots
  .readme/template_plugin_instruction.md
                                    plugin-center instruction skeleton; it can only use the instruction_* keys
                                    and the runtime help rendered from strings.xml
                                    (D:/idea-projects/AUTOJS6_PLUGIN_INSTRUCTION_AGENTS.md)
  .changelog/lang_<code>.json      localized changelog labels and $data entries
  .changelog/template_changelog.md changelog skeleton
  version.properties               VERSION_NAME (must match the newest changelog entry)

Generated artifacts (36 in total, never edit them by hand):
  .readme/README-<code>.md                       x 10
  README.md                                      copy of the default language
  app/src/main/assets/doc/CHANGELOG-<name>.md    x 13 (zh-Hans/HK/TW expand to Android aliases)
  app/src/main/assets/doc/CHANGELOG.md           copy of the default language
  app/src/main/res/raw*/plugin_instruction.md    x 11 (10 locales plus the English default)

Validated but not generated:
  app/src/main/res/values*/strings.xml           key parity, plugin_description sync

Usage:
  py .python/generate_markdown.py            regenerate all artifacts
  py .python/generate_markdown.py --check    verify artifacts match sources (CI gate, writes nothing)

Exit protocol: prints MARKDOWN_OK on success, MARKDOWN_ERROR <reason> on failure (exit code 1).
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path
from typing import Any
from xml.etree import ElementTree

LANGUAGE_CODES = [
    "en",
    "ar",
    "es",
    "fr",
    "ja",
    "ko",
    "ru",
    "zh-Hans",
    "zh-Hant-HK",
    "zh-Hant-TW",
]
LANGUAGE_CODE_DEFAULT = "zh-Hans"
ANDROID_CHANGELOG_ALIASES = {
    "zh-Hans": ["zh", "zh-Hans"],
    "zh-Hant-HK": ["zh-rHK", "zh-Hant-HK"],
    "zh-Hant-TW": ["zh-rTW", "zh-Hant-TW"],
}
ANDROID_STRING_DIRECTORIES = {
    "zh-Hans": "values-zh",
    "zh-Hant-HK": "values-zh-rHK",
    "zh-Hant-TW": "values-zh-rTW",
    "en": "values-en",
    "fr": "values-fr",
    "es": "values-es",
    "ja": "values-ja",
    "ko": "values-ko",
    "ru": "values-ru",
    "ar": "values-ar",
}
ANDROID_INSTRUCTION_DIRECTORIES = {
    "zh-Hans": "raw-zh",
    "zh-Hant-HK": "raw-zh-rHK",
    "zh-Hant-TW": "raw-zh-rTW",
    "en": "raw-en",
    "fr": "raw-fr",
    "es": "raw-es",
    "ja": "raw-ja",
    "ko": "raw-ko",
    "ru": "raw-ru",
    "ar": "raw-ar",
}
ANDROID_DEFAULT_LANGUAGE = "en"

# These resources are user-facing protocol summaries or shared troubleshooting text.
# Require the keys even if accidentally removed from every locale at once.
RUNTIME_MESSAGE_FORMATS = {
    "runtime_diagnostic_label": [],
    "runtime_error_busy": [],
    "runtime_error_cancelled": [],
    "runtime_error_internal": [],
    "runtime_error_invalid_request": [],
    "runtime_error_non_zero_exit": ["%1$d"],
    "runtime_error_output_limit": [],
    "runtime_error_page_size": ["%1$d", "%2$d"],
    "runtime_error_permission": [],
    "runtime_error_source_too_large": ["%1$d"],
    "runtime_error_spawn_failed": [],
    "runtime_error_timeout": [],
    "runtime_error_unavailable": [],
    "runtime_help_activation": [],
    "runtime_help_android_version": [],
    "runtime_help_heading": [],
    "runtime_help_language": [],
}

CHANGELOG_CATEGORIES = ["hint", "feature", "fix", "improvement", "dependency"]
CHANGELOG_LABEL_KEYS = [f"changelog_label_{category}" for category in CHANGELOG_CATEGORIES]
CHANGELOG_DATA_KEY = "$data"

README_LIST_KEYS = [
    "features",
    "usage_steps",
    "compatibility_points",
    "limitations",
    "security_points",
]
README_FAQ_KEY = "faq"

# Plugin-center instruction copy lives in its own keys and never borrows README fields.
INSTRUCTION_KEY_PREFIX = "instruction_"
INSTRUCTION_LIST_KEYS = [
    "instruction_start_steps",
    "instruction_features",
    "instruction_script_notes",
    "instruction_requirements",
]
INSTRUCTION_FAQ_KEY = "instruction_faq"
INSTRUCTION_REQUIRED_KEYS = [
    "instruction_p_what",
    "instruction_h3_start",
    "instruction_start_steps",
    "instruction_h3_requirements",
    "instruction_requirements",
]

EXPECTED_SAMPLE_FILES = {
    "camera-frames.bun.js": ("host.camera", "session.analyze", "session.capture", "camera.recycle"),
    "fetch.bun.js": ("fetch(", "AbortController"),
    "file-io.bun.js": ("Bun.write", "Bun.file"),
    "hello.bun.js": ("Bun.version", "process.platform"),
    "host-api.bun.js": ("AUTOJS6_HOST_CLIENT_MODULE", "createHostClient", "hasCapability", "coordinates.cX"),
    "opencc-images.bun.js": ("host.opencc.s2t", "images.fromBase64", "images.readPixels", "images.recycle"),
    "output-streams.bun.js": ("console.log", "console.error", "process.stdout", "process.stderr"),
    "typescript.bun.ts": ("interface Task", "TaskState"),
}
SAMPLE_DIRECTIVE = '"bun";'
SAMPLE_NAME_PATTERN = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*\.bun\.(?:js|ts)$")
SAMPLE_RELATIVE_IMPORT_PATTERN = re.compile(
    r"(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s*)['\"]\.{1,2}(?:/|['\"])",
)
SAMPLE_INSTALL_COMMAND_PATTERN = re.compile(
    r"\b(?:bunx|bun\s+install|npm\s+install|pnpm\s+install|yarn\s+install)\b",
    re.IGNORECASE,
)

EXPECTED_ARTIFACT_COUNT = 36
README_LATEST_RELEASES = 3

PLACEHOLDER_MARKERS = (
    "TODO_TRANSLATION",
    "TRANSLATION_PENDING",
    "MACHINE_TRANSLATION_PLACEHOLDER",
)
TEMPLATE_PATTERN = re.compile(r"\{\{\s*([A-Za-z0-9_$.-]+)\s*\}\}")
RELEASED_DATE_PATTERN = re.compile(r"^\d{4}/\d{2}/\d{2}$")
ANDROID_API_TO_VERSION = {
    28: "9",
    29: "10",
    30: "11",
    31: "12",
    32: "12L",
    33: "13",
    34: "14",
    35: "15",
    36: "16",
}


class MarkdownGenerationError(Exception):
    """Raised when sources are inconsistent or artifacts cannot be produced."""


def require(condition: bool, message: str) -> None:
    if not condition:
        raise MarkdownGenerationError(message)


# ---------------------------------------------------------------------------
# Source loading and hygiene checks
# ---------------------------------------------------------------------------

def reject_duplicate_pairs(pairs: list[tuple[str, Any]]) -> dict[str, Any]:
    result: dict[str, Any] = {}
    for key, value in pairs:
        require(key not in result, f"Duplicate JSON key: {key!r}")
        result[key] = value
    return result


def validate_no_fullwidth_symbols(path: Path, text: str) -> None:
    for line_number, line in enumerate(text.splitlines(), start=1):
        for ch in line:
            if unicodedata.east_asian_width(ch) in ("F", "W") and unicodedata.category(ch)[0] in ("P", "S", "Z"):
                raise MarkdownGenerationError(
                    f"Fullwidth symbol {ch!r} (U+{ord(ch):04X}) in {path} at line {line_number}"
                )


def validate_no_placeholder_markers(path: Path, text: str) -> None:
    for marker in PLACEHOLDER_MARKERS:
        require(marker not in text, f"Translation placeholder {marker!r} left in {path}")


def load_text(path: Path) -> str:
    require(path.is_file(), f"Missing source file: {path}")
    require(not path.is_symlink(), f"Refusing to read symlink: {path}")
    try:
        text = path.read_text(encoding="utf-8")
    except UnicodeDecodeError as error:
        raise MarkdownGenerationError(f"Invalid UTF-8 in {path}: {error}") from None
    validate_no_fullwidth_symbols(path, text)
    validate_no_placeholder_markers(path, text)
    return text


def load_json(path: Path) -> dict[str, Any]:
    text = load_text(path)
    try:
        data = json.loads(text, object_pairs_hook=reject_duplicate_pairs)
    except MarkdownGenerationError as error:
        raise MarkdownGenerationError(f"{error} in {path}") from None
    except json.JSONDecodeError as error:
        raise MarkdownGenerationError(f"Invalid JSON in {path}: {error}") from None
    require(isinstance(data, dict), f"JSON root must be an object: {path}")
    return data


# ---------------------------------------------------------------------------
# Cross-language shape validation
# ---------------------------------------------------------------------------

def validate_key_parity(items: dict[str, dict[str, Any]], kind: str) -> None:
    reference = set(items[LANGUAGE_CODE_DEFAULT])
    for code, content in items.items():
        keys = set(content)
        missing = sorted(reference - keys)
        extra = sorted(keys - reference)
        require(
            not missing and not extra,
            f"{kind} key mismatch for {code!r}: missing={missing} extra={extra}",
        )


def validate_language_source_inventory(root: Path) -> None:
    expected_readme = {f"lang_{code}.json" for code in LANGUAGE_CODES}
    expected_changelog = {f"lang_{code}.json" for code in LANGUAGE_CODES}
    actual_readme = {path.name for path in (root / ".readme").glob("lang_*.json")}
    actual_changelog = {path.name for path in (root / ".changelog").glob("lang_*.json")}
    require(
        actual_readme == expected_readme,
        f"README language source mismatch: missing={sorted(expected_readme - actual_readme)} "
        f"extra={sorted(actual_readme - expected_readme)}",
    )
    require(
        actual_changelog == expected_changelog,
        f"Changelog language source mismatch: missing={sorted(expected_changelog - actual_changelog)} "
        f"extra={sorted(actual_changelog - expected_changelog)}",
    )


def validate_sample_source(path: Path, source: str) -> None:
    require(
        SAMPLE_NAME_PATTERN.fullmatch(path.name) is not None,
        f"Sample file name must use <topic>.bun.js or <topic>.bun.ts: {path.name}",
    )
    require("\x00" not in source, f"Sample contains a NUL byte: {path.name}")
    lines = source.splitlines()
    require(bool(lines) and lines[0] == SAMPLE_DIRECTIVE, f"Sample must start with {SAMPLE_DIRECTIVE}: {path.name}")
    require(source.endswith("\n"), f"Sample must end with a newline: {path.name}")
    require(
        any(line.lstrip().startswith("//") for line in lines[1:]),
        f"Sample must explain its behavior with comments: {path.name}",
    )
    require(
        SAMPLE_RELATIVE_IMPORT_PATTERN.search(source) is None,
        f"Sample must remain self-contained and cannot use relative imports: {path.name}",
    )
    normalized_commands = re.sub(r"['\"\[\](),]", " ", source)
    require(
        SAMPLE_INSTALL_COMMAND_PATTERN.search(normalized_commands) is None,
        f"Sample cannot install packages or invoke bunx: {path.name}",
    )
    for token in EXPECTED_SAMPLE_FILES.get(path.name, ()):
        require(token in source, f"Sample {path.name} is missing its expected behavior marker {token!r}")


def validate_samples(root: Path) -> None:
    sample_directory = root / "samples"
    require(sample_directory.is_dir(), f"Missing sample directory: {sample_directory}")
    require(not sample_directory.is_symlink(), f"Refusing to inspect symlink: {sample_directory}")
    actual = {
        path.name
        for path in sample_directory.iterdir()
        if path.is_file() and (path.name.endswith(".bun.js") or path.name.endswith(".bun.ts"))
    }
    expected = set(EXPECTED_SAMPLE_FILES)
    require(
        actual == expected,
        f"Sample inventory mismatch: expected={sorted(expected)} actual={sorted(actual)}",
    )
    for name in sorted(expected):
        path = sample_directory / name
        require(not path.is_symlink(), f"Refusing to read sample symlink: {path}")
        validate_sample_source(path, load_text(path))


def shape_of(value: Any) -> Any:
    if isinstance(value, dict):
        return ("dict", tuple(sorted(value)))
    if isinstance(value, list):
        return ("list", len(value), tuple(shape_of(item) for item in value))
    return type(value).__name__


def validate_collection_shapes(items: dict[str, dict[str, Any]], kind: str) -> None:
    reference = items[LANGUAGE_CODE_DEFAULT]
    for code, content in items.items():
        for key, value in content.items():
            require(
                shape_of(value) == shape_of(reference[key]),
                f"{kind} field {key!r} for {code!r} does not match the "
                f"{LANGUAGE_CODE_DEFAULT!r} shape (type, list length, or object keys differ)",
            )


def validate_readme_language(code: str, content: dict[str, Any]) -> None:
    for key in README_LIST_KEYS:
        require(key in content, f"README language {code!r} is missing the {key!r} list")
        require(isinstance(content[key], list) and content[key], f"README {code!r} field {key!r} must be a non-empty list")
        for item in content[key]:
            require(isinstance(item, str), f"README {code!r} field {key!r} must contain strings only")
    require(README_FAQ_KEY in content, f"README language {code!r} is missing the {README_FAQ_KEY!r} list")
    for index, item in enumerate(content[README_FAQ_KEY]):
        require(
            isinstance(item, dict) and set(item) == {"q", "a"},
            f"README {code!r} faq[{index}] must be an object with exactly the keys 'q' and 'a'",
        )


def validate_instruction_language(code: str, content: dict[str, Any]) -> None:
    for key in INSTRUCTION_REQUIRED_KEYS:
        require(key in content, f"Instruction language {code!r} is missing {key!r}")
    for key, value in content.items():
        if not key.startswith(INSTRUCTION_KEY_PREFIX):
            continue
        if key in INSTRUCTION_LIST_KEYS:
            require(isinstance(value, list) and value, f"Instruction {code!r} field {key!r} must be a non-empty list")
            for item in value:
                require(isinstance(item, str) and item, f"Instruction {code!r} field {key!r} must contain non-empty strings only")
        elif key == INSTRUCTION_FAQ_KEY:
            require(isinstance(value, list) and value, f"Instruction {code!r} field {key!r} must be a non-empty list")
            for index, item in enumerate(value):
                require(
                    isinstance(item, dict) and set(item) == {"q", "a"} and all(isinstance(text, str) and text for text in item.values()),
                    f"Instruction {code!r} {key}[{index}] must be an object with non-empty 'q' and 'a'",
                )
        else:
            require(isinstance(value, str) and value, f"Instruction {code!r} field {key!r} must be non-empty text")
        # UI names are quoted with ASCII double quotes; an odd count means a quote was swallowed on the way in.
        texts = [value] if isinstance(value, str) else [
            text for item in value for text in (item.values() if isinstance(item, dict) else [item])
        ]
        for text in texts:
            require(text.count('"') % 2 == 0, f"Instruction {code!r} field {key!r} has an unpaired double quote: {text[:60]!r}")


def validate_changelog_language(code: str, content: dict[str, Any]) -> None:
    expected_keys = set(CHANGELOG_LABEL_KEYS) | {CHANGELOG_DATA_KEY}
    require(
        set(content) == expected_keys,
        f"Changelog {code!r} must contain exactly the label keys and {CHANGELOG_DATA_KEY!r}",
    )
    data = content[CHANGELOG_DATA_KEY]
    require(isinstance(data, dict) and data, f"Changelog {code!r} {CHANGELOG_DATA_KEY!r} must be a non-empty object")
    for version, entry in data.items():
        require(isinstance(entry, dict), f"Changelog {code!r} entry {version!r} must be an object")
        require("released_date" in entry, f"Changelog {code!r} entry {version!r} is missing released_date")
        require(
            RELEASED_DATE_PATTERN.match(str(entry["released_date"])) is not None,
            f"Changelog {code!r} entry {version!r} released_date must look like YYYY/MM/DD",
        )
        unknown = sorted(set(entry) - {"released_date"} - set(CHANGELOG_CATEGORIES))
        require(not unknown, f"Changelog {code!r} entry {version!r} has unknown fields: {unknown}")
        for category in CHANGELOG_CATEGORIES:
            if category in entry:
                require(
                    isinstance(entry[category], list) and entry[category],
                    f"Changelog {code!r} entry {version!r} category {category!r} must be a non-empty list",
                )


def validate_changelog_shapes(changelog_sources: dict[str, dict[str, Any]]) -> None:
    reference = changelog_sources[LANGUAGE_CODE_DEFAULT][CHANGELOG_DATA_KEY]
    reference_versions = list(reference)
    for code, content in changelog_sources.items():
        data = content[CHANGELOG_DATA_KEY]
        require(
            list(data) == reference_versions,
            f"Changelog {code!r} versions {list(data)} do not match "
            f"{LANGUAGE_CODE_DEFAULT!r} versions {reference_versions}",
        )
        for version, entry in data.items():
            reference_entry = reference[version]
            require(
                set(entry) == set(reference_entry),
                f"Changelog {code!r} entry {version!r} fields differ from {LANGUAGE_CODE_DEFAULT!r}",
            )
            require(
                entry["released_date"] == reference_entry["released_date"],
                f"Changelog {code!r} entry {version!r} released_date differs from {LANGUAGE_CODE_DEFAULT!r}",
            )
            for category in CHANGELOG_CATEGORIES:
                if category in reference_entry:
                    require(
                        len(entry[category]) == len(reference_entry[category]),
                        f"Changelog {code!r} entry {version!r} category {category!r} "
                        f"item count differs from {LANGUAGE_CODE_DEFAULT!r}",
                    )


# ---------------------------------------------------------------------------
# version.properties alignment
# ---------------------------------------------------------------------------

def read_properties(path: Path) -> dict[str, str]:
    properties: dict[str, str] = {}
    for line in load_text(path).splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("#") or "=" not in stripped:
            continue
        key, _, value = stripped.partition("=")
        properties[key.strip()] = value.strip()
    return properties


def current_version_label(root: Path) -> str:
    version_name = read_properties(root / "version.properties").get("VERSION_NAME", "")
    require(bool(version_name), "VERSION_NAME is missing from version.properties")
    return version_name if version_name.startswith("v") else f"v{version_name}"


def validate_version_alignment(root: Path, changelog_sources: dict[str, dict[str, Any]]) -> str:
    label = current_version_label(root)
    newest = next(iter(changelog_sources[LANGUAGE_CODE_DEFAULT][CHANGELOG_DATA_KEY]))
    require(
        newest == label,
        f"The newest changelog entry {newest!r} does not match version.properties VERSION_NAME {label!r}",
    )
    return label


def parse_integer(value: Any, field: str) -> int:
    try:
        return int(str(value))
    except (TypeError, ValueError):
        raise MarkdownGenerationError(f"{field} must be an integer, found {value!r}") from None


def validate_android_compatibility_alignment(root: Path, common: dict[str, Any]) -> None:
    properties = read_properties(root / "version.properties")
    runtime_lock = load_json(root / "tools" / "bun-runtime" / "runtime.lock.json")
    android_build = runtime_lock.get("androidBuild")
    require(isinstance(android_build, dict), "runtime.lock.json androidBuild must be an object")

    manifest_api = parse_integer(properties.get("MIN_SDK_VERSION"), "version.properties MIN_SDK_VERSION")
    lock_api = parse_integer(android_build.get("minimumSupportedApi"), "runtime lock minimumSupportedApi")
    documentation_api = parse_integer(common.get("android_min_sdk"), ".readme/common.json android_min_sdk")
    require(
        manifest_api == lock_api == documentation_api,
        "Android minimum API drift: "
        f"version.properties={manifest_api}, runtime.lock.json={lock_api}, README common={documentation_api}",
    )

    expected_version = ANDROID_API_TO_VERSION.get(manifest_api)
    require(expected_version is not None, f"No Android version mapping is defined for API {manifest_api}")
    documented_version = str(common.get("min_android_version", ""))
    require(
        documented_version == expected_version,
        f"Android API {manifest_api} maps to Android {expected_version}, not {documented_version!r}",
    )


# ---------------------------------------------------------------------------
# Android resource validation (validated, never generated)
# ---------------------------------------------------------------------------

def android_string_value(raw: str) -> str:
    return raw.replace("\\'", "'").replace('\\"', '"').replace("\\n", "\n")


def read_android_strings(path: Path) -> dict[str, str]:
    try:
        tree = ElementTree.fromstring(load_text(path))
    except ElementTree.ParseError as error:
        raise MarkdownGenerationError(f"Invalid XML in {path}: {error}") from None
    strings: dict[str, str] = {}
    names: list[str] = []
    for element in tree.iter("string"):
        name = element.get("name")
        require(bool(name), f"Nameless <string> element in {path}")
        require(name not in strings, f"Duplicate <string name={name!r}> in {path}")
        names.append(name)
        strings[name] = android_string_value(element.text or "")
    require(names == sorted(names), f"<string> elements are not sorted by name in {path}")
    return strings


def validate_localized_resources(root: Path, languages: dict[str, dict[str, Any]]) -> None:
    resources = root / "app" / "src" / "main" / "res"
    default_strings = read_android_strings(resources / "values" / "strings.xml")
    reference_keys = set(default_strings)
    require("app_name" not in reference_keys, "app_name must be generated as a non-translatable resource")
    validate_runtime_messages(default_strings, "values")

    directories = dict(ANDROID_STRING_DIRECTORIES)
    localized_strings: dict[str, dict[str, str]] = {}
    for code, directory in directories.items():
        strings = read_android_strings(resources / directory / "strings.xml")
        localized_strings[code] = strings
        validate_runtime_messages(strings, directory)
        missing = sorted(reference_keys - set(strings))
        extra = sorted(set(strings) - reference_keys)
        require(
            not missing and not extra,
            f"strings.xml key mismatch in {directory}: missing={missing} extra={extra}",
        )
        synopsis = languages[code]["text_plugin_synopsis"]
        require(
            strings["plugin_description"] == synopsis,
            f"plugin_description in {directory} does not match text_plugin_synopsis of {code!r}",
        )
    require(
        default_strings["plugin_description"] == languages[ANDROID_DEFAULT_LANGUAGE]["text_plugin_synopsis"],
        f"plugin_description in values does not match text_plugin_synopsis of {ANDROID_DEFAULT_LANGUAGE!r}",
    )
    require(
        default_strings == localized_strings[ANDROID_DEFAULT_LANGUAGE],
        "values/strings.xml and values-en/strings.xml must be identical",
    )
    for directory in ["values", *directories.values()]:
        description = read_android_strings(resources / directory / "strings.xml")["plugin_description"]
        require(
            not description.endswith((".", "!", "?")),
            f"plugin_description in {directory} must not end with terminal punctuation",
        )

# ---------------------------------------------------------------------------
# Rendering helpers
# ---------------------------------------------------------------------------

def validate_runtime_messages(strings: dict[str, str], directory: str) -> None:
    for key, expected in RUNTIME_MESSAGE_FORMATS.items():
        text = strings.get(key, "")
        require(bool(text.strip()), f"Missing or empty runtime message {directory}/{key}")
        # Match only positional integer placeholders, allowing adjacent non-Latin text.
        placeholders = re.findall(r"%[0-9]+\$d", text)
        remainder = re.sub(r"%[0-9]+\$d", "", text)
        require(sorted(placeholders) == expected and "%" not in remainder,
                f"Runtime message format mismatch in {directory}/{key}")
        require(not any(char in text for char in "，。；：！？“”‘’…"),
                f"Runtime message must use ASCII punctuation in {directory}/{key}")


def runtime_help_values(root: Path, code: str) -> dict[str, str]:
    strings = read_android_strings(root / "app/src/main/res" / ANDROID_STRING_DIRECTORIES[code] / "strings.xml")
    lines = [strings["runtime_help_language"], "",
             f'- {strings["runtime_help_activation"]}',
             f'- {strings["runtime_help_android_version"]}',
             f'- `TIMEOUT`: {strings["runtime_error_timeout"]}',
             f'- `OUTPUT_LIMIT`: {strings["runtime_error_output_limit"]}',
             f'- `RUNTIME_UNAVAILABLE`: {strings["runtime_error_unavailable"]}']
    return {"runtime_help_heading": strings["runtime_help_heading"],
            "placeholder_runtime_help": "\n".join(lines)}


def instruction_runtime_help(root: Path, code: str) -> str:
    """The runtime error help of the instruction FAQ, taken verbatim from strings.xml (BunRuntimeMessagesInstrumentedTest checks it)."""
    strings = read_android_strings(root / "app/src/main/res" / ANDROID_STRING_DIRECTORIES[code] / "strings.xml")
    return "\n".join([
        f'- {strings["runtime_help_activation"]}',
        f'- {strings["runtime_help_android_version"]}',
        f'- `TIMEOUT`: {strings["runtime_error_timeout"]}',
        f'- `OUTPUT_LIMIT`: {strings["runtime_error_output_limit"]}',
        f'- `RUNTIME_UNAVAILABLE`: {strings["runtime_error_unavailable"]}',
    ])


def render_template(text: str, values: dict[str, Any]) -> str:
    def replace(match: re.Match[str]) -> str:
        key = match.group(1).strip()
        require(key in values, f"Missing template value: {key}")
        return str(values[key])

    return TEMPLATE_PATTERN.sub(replace, text)


def render_dynamic(value: Any, values: dict[str, Any]) -> Any:
    if isinstance(value, dict):
        return {key: render_dynamic(item, values) for key, item in value.items()}
    if isinstance(value, list):
        return [render_dynamic(item, values) for item in value]
    if isinstance(value, str):
        return render_template(value, values)
    return value


def bullet_list(items: list[str]) -> str:
    return "\n".join(f"- {item}" for item in items)


def numbered_list(items: list[str]) -> str:
    return "\n".join(f"{index}. {item}" for index, item in enumerate(items, start=1))


def faq_list(items: list[dict[str, str]]) -> str:
    return "\n\n".join(f"#### {item['q']}\n\n{item['a']}" for item in items)


def instruction_faq(items: list[dict[str, str]]) -> str:
    return "\n\n".join(f"**{item['q']}**\n\n{item['a']}" for item in items)


def build_instruction_values(code: str, languages: dict[str, dict[str, Any]]) -> dict[str, Any]:
    """Only instruction_* keys reach the instruction template, so it cannot borrow README copy."""
    values = {key: value for key, value in languages[code].items() if key.startswith(INSTRUCTION_KEY_PREFIX)}
    for key in INSTRUCTION_LIST_KEYS:
        if key in values:
            render = numbered_list if key == "instruction_start_steps" else bullet_list
            values[f"placeholder_{key}"] = render(values[key])
    if INSTRUCTION_FAQ_KEY in values:
        values[f"placeholder_{INSTRUCTION_FAQ_KEY}"] = instruction_faq(values[INSTRUCTION_FAQ_KEY])
    return values


def markdown_link(label: str, url: str) -> str:
    return f"[{label}]({url})"


# ---------------------------------------------------------------------------
# Source assembly
# ---------------------------------------------------------------------------

def load_languages(root: Path) -> tuple[dict[str, dict[str, Any]], dict[str, dict[str, Any]]]:
    readme_dir = root / ".readme"
    changelog_dir = root / ".changelog"
    common = load_json(readme_dir / "common.json")
    version_name = current_version_label(root).removeprefix("v")

    validate_android_compatibility_alignment(root, common)

    validate_language_source_inventory(root)
    raw_languages = {code: load_json(readme_dir / f"lang_{code}.json") for code in LANGUAGE_CODES}
    raw_changelogs = {code: load_json(changelog_dir / f"lang_{code}.json") for code in LANGUAGE_CODES}

    validate_key_parity(raw_languages, "README")
    validate_collection_shapes(raw_languages, "README")
    for code in LANGUAGE_CODES:
        validate_readme_language(code, raw_languages[code])
        validate_instruction_language(code, raw_languages[code])
        validate_changelog_language(code, raw_changelogs[code])
    validate_changelog_shapes(raw_changelogs)
    validate_version_alignment(root, raw_changelogs)

    languages: dict[str, dict[str, Any]] = {}
    changelogs: dict[str, dict[str, Any]] = {}
    for code in LANGUAGE_CODES:
        merged_language = {**common, **raw_languages[code], "version_name": version_name}
        languages[code] = render_dynamic(merged_language, merged_language)

        raw_changelog = raw_changelogs[code]
        changelog_values = {key: value for key, value in raw_changelog.items() if key != CHANGELOG_DATA_KEY}
        changelog_values = render_dynamic(changelog_values, {**common, **changelog_values})
        changelogs[code] = {
            "values": changelog_values,
            "data": render_dynamic(raw_changelog[CHANGELOG_DATA_KEY], {**common, **changelog_values}),
        }

    validate_localized_resources(root, languages)
    return languages, changelogs


def format_changelog_items(changelog: dict[str, Any], limit: int | None = None, heading_level: int = 1) -> str:
    values = changelog["values"]
    heading = "#" * heading_level
    bullet = "*" if heading_level == 1 else "-"
    chunks = []
    for index, (version_name, item) in enumerate(changelog["data"].items()):
        if limit is not None and index >= limit:
            break
        date_line = f"###### {item['released_date']}" if heading_level == 1 else f"_{item['released_date']}_"
        lines = [f"{heading} {version_name}", "", date_line, ""]
        for category in CHANGELOG_CATEGORIES:
            for text in item.get(category, []):
                lines.append(f"{bullet} `{values[f'changelog_label_{category}']}` {text}")
        chunks.append("\n".join(lines).rstrip())
    return "\n\n".join(chunks).rstrip() + "\n"


def build_language_list(target_code: str, languages: dict[str, dict[str, Any]]) -> str:
    repo_url = languages[target_code]["repo_url"]
    lines = []
    for code in LANGUAGE_CODES:
        content = languages[code]
        label = f"{content['$name']} [{code}]"
        if code == target_code:
            lines.append(f"- {label} # {content['text_current_lowercase']}")
        else:
            lines.append(f"- {markdown_link(label, f'{repo_url}/blob/master/.readme/README-{code}.md')}")
    return "\n".join(lines)


def build_readme_values(
    code: str,
    languages: dict[str, dict[str, Any]],
    changelogs: dict[str, dict[str, Any]],
) -> dict[str, Any]:
    content = dict(languages[code])
    repo_url = content["repo_url"]
    content["placeholder_ul_languages_all_supported"] = build_language_list(code, languages)
    content["placeholder_features"] = bullet_list(content["features"])
    content["placeholder_usage_steps"] = numbered_list(content["usage_steps"])
    content["placeholder_compatibility_points"] = bullet_list(content["compatibility_points"])
    content["placeholder_limitations"] = bullet_list(content["limitations"])
    content["placeholder_security_points"] = bullet_list(content["security_points"])
    content["placeholder_faq"] = faq_list(content[README_FAQ_KEY])
    content["placeholder_latest_release_history"] = format_changelog_items(
        changelogs[code],
        limit=README_LATEST_RELEASES,
        heading_level=4,
    ).rstrip()
    content["placeholder_read_more_in_changelog_md"] = markdown_link(
        "CHANGELOG.md",
        f"{repo_url}/blob/master/app/src/main/assets/doc/CHANGELOG-{code}.md",
    )
    return content


# ---------------------------------------------------------------------------
# Artifact construction, drift detection, and writing
# ---------------------------------------------------------------------------

def build_artifacts(root: Path) -> dict[Path, str]:
    readme_dir = root / ".readme"
    changelog_dir = root / ".changelog"
    android_changelog_dir = root / "app" / "src" / "main" / "assets" / "doc"
    android_resource_dir = root / "app" / "src" / "main" / "res"

    validate_samples(root)
    languages, changelogs = load_languages(root)
    readme_template = load_text(readme_dir / "template_readme.md")
    instruction_template = load_text(readme_dir / "template_plugin_instruction.md")
    changelog_template = load_text(changelog_dir / "template_changelog.md")

    artifacts: dict[Path, str] = {}

    for code in LANGUAGE_CODES:
        values = dict(languages[code])
        values["placeholder_release_history"] = format_changelog_items(changelogs[code]).rstrip()
        output = render_template(changelog_template, values)
        for name in ANDROID_CHANGELOG_ALIASES.get(code, [code]):
            artifacts[android_changelog_dir / f"CHANGELOG-{name}.md"] = output
        if code == LANGUAGE_CODE_DEFAULT:
            artifacts[android_changelog_dir / "CHANGELOG.md"] = output

    for code in LANGUAGE_CODES:
        values = {**build_readme_values(code, languages, changelogs), **runtime_help_values(root, code)}
        output = render_template(readme_template, values)
        artifacts[readme_dir / f"README-{code}.md"] = output
        if code == LANGUAGE_CODE_DEFAULT:
            artifacts[root / "README.md"] = output

    for code in LANGUAGE_CODES:
        values = build_instruction_values(code, languages)
        values["placeholder_instruction_runtime_help"] = instruction_runtime_help(root, code)
        output = render_template(instruction_template, values)
        directory = ANDROID_INSTRUCTION_DIRECTORIES[code]
        artifacts[android_resource_dir / directory / "plugin_instruction.md"] = output
        if code == ANDROID_DEFAULT_LANGUAGE:
            artifacts[android_resource_dir / "raw" / "plugin_instruction.md"] = output

    require(
        len(artifacts) == EXPECTED_ARTIFACT_COUNT,
        f"Expected {EXPECTED_ARTIFACT_COUNT} artifacts, produced {len(artifacts)}",
    )
    return artifacts


def generated_inventory(root: Path) -> set[Path]:
    inventory: set[Path] = set()
    readme_default = root / "README.md"
    if readme_default.is_file():
        inventory.add(readme_default)
    inventory.update((root / ".readme").glob("README-*.md"))
    inventory.update((root / "app" / "src" / "main" / "assets" / "doc").glob("CHANGELOG*.md"))
    inventory.update((root / "app" / "src" / "main" / "res").glob("raw*/plugin_instruction.md"))
    return inventory


def check_artifacts(root: Path, artifacts: dict[Path, str]) -> None:
    drift: list[str] = []
    for path, expected in sorted(artifacts.items()):
        if not path.is_file():
            drift.append(f"missing: {path.relative_to(root)}")
        elif path.read_text(encoding="utf-8") != expected:
            drift.append(f"stale: {path.relative_to(root)}")
    for path in sorted(generated_inventory(root) - set(artifacts)):
        drift.append(f"orphan: {path.relative_to(root)}")
    require(not drift, "artifact drift detected -> " + "; ".join(drift))


def write_artifacts(root: Path, artifacts: dict[Path, str]) -> None:
    for path, text in artifacts.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8", newline="\n")
        print(f"Generated {path.relative_to(root)}")
    orphans = sorted(generated_inventory(root) - set(artifacts))
    require(
        not orphans,
        "orphan generated files present -> " + "; ".join(str(path.relative_to(root)) for path in orphans),
    )


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

def parse_arguments(argv: list[str] | None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Generate localized README and CHANGELOG files")
    parser.add_argument("--check", action="store_true", help="verify artifacts match sources without writing")
    parser.add_argument("--root", type=Path, default=None, help=argparse.SUPPRESS)
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    arguments = parse_arguments(argv)
    root = (arguments.root or Path(__file__).resolve().parents[1]).resolve()
    mode = "check" if arguments.check else "write"
    try:
        require(LANGUAGE_CODE_DEFAULT in LANGUAGE_CODES, f"Default language {LANGUAGE_CODE_DEFAULT!r} is not supported")
        artifacts = build_artifacts(root)
        if arguments.check:
            check_artifacts(root, artifacts)
        else:
            write_artifacts(root, artifacts)
    except MarkdownGenerationError as error:
        print(f"MARKDOWN_ERROR {error}")
        return 1
    print(f"MARKDOWN_OK languages={len(LANGUAGE_CODES)} artifacts={len(artifacts)} mode={mode}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
