/*
Language: Euphoria
Description: OpenEuphoria 4, a simple, fast, interpreted or compiled programming language built around atoms and sequences
Category: scripting
Author: Exercism
Website: https://openeuphoria.org/
*/

import { type HLJSApi, type Language, type Mode } from "highlight.js";

// Taken from OpenEuphoria's include/euphoria/keywords.e
const KEYWORDS = [
  "and",
  "as",
  "break",
  "by",
  "case",
  "constant",
  "continue",
  "deprecate",
  "do",
  "else",
  "elsedef",
  "elsif",
  "elsifdef",
  "end",
  "entry",
  "enum",
  "exit",
  "export",
  "fallthru",
  "for",
  "function",
  "global",
  "goto",
  "if",
  "ifdef",
  "include",
  "label",
  "loop",
  "namespace",
  "not",
  "or",
  "override",
  "procedure",
  "public",
  "retry",
  "return",
  "routine",
  "switch",
  "then",
  "to",
  "type",
  "until",
  "while",
  "with",
  "without",
  "xor",
];

// keywords.e lists these with the built-in routines. They are the four
// built-in types, so we highlight them as types. "atom" and "sequence" are
// rare outside Euphoria, so they count for more in language detection.
const TYPES = ["atom|3", "integer", "object", "sequence|3"];

// The rest of the built-in routines from keywords.e
const BUILT_INS = [
  "abort",
  "and_bits",
  "append",
  "arctan",
  "c_func",
  "c_proc",
  "call",
  "call_func",
  "call_proc",
  "clear_screen",
  "close",
  "command_line",
  "compare",
  "cos",
  "date",
  "delete",
  "delete_routine",
  "equal",
  "find",
  "floor",
  "get_key",
  "getc",
  "getenv",
  "gets",
  "hash",
  "head",
  "include_paths",
  "insert",
  "length",
  "log",
  "machine_func",
  "machine_proc",
  "match",
  "mem_copy",
  "mem_set",
  "not_bits",
  "open",
  "option_switches",
  "or_bits",
  "peek",
  "peek2s",
  "peek2u",
  "peek4s",
  "peek4u",
  "peek8s",
  "peek8u",
  "peek_longs",
  "peek_longu",
  "peek_pointer",
  "peeks",
  "peek_string",
  "pixel",
  "platform",
  "poke",
  "poke2",
  "poke4",
  "poke8",
  "poke_long",
  "poke_pointer",
  "position",
  "power",
  "prepend",
  "print",
  "printf",
  "puts",
  "rand",
  "remainder",
  "remove",
  "repeat",
  "replace",
  "routine_id",
  "sin",
  "sizeof",
  "splice",
  "sprintf",
  "sqrt",
  "system",
  "system_exec",
  "tail",
  "tan",
  "task_clock_start",
  "task_clock_stop",
  "task_create",
  "task_list",
  "task_schedule",
  "task_self",
  "task_status",
  "task_suspend",
  "task_yield",
  "time",
  "trace",
  "xor_bits",
];

// TRUE and FALSE come from std/types.e, but almost every program uses them.
const LITERALS = ["TRUE", "FALSE"];

export default function (hljs: HLJSApi): Language {
  const ESCAPE: Mode = {
    scope: "char.escape",
    match:
      /\\(?:[nrt0eE"'\\]|x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4}|U[0-9A-Fa-f]{8}|b[01]+)/,
    relevance: 0,
  };

  const STRING: Mode = {
    scope: "string",
    variants: [
      // Raw strings, which can span lines and have no escapes
      { begin: /"""/, end: /"""/ },
      { begin: /`/, end: /`/ },
      // Hex and bit strings, such as x"1F 2A" and b"1010"
      { begin: /\b[xuUb]"/, end: /"/, illegal: /\n/ },
      { begin: /"/, end: /"/, illegal: /\n/, contains: [ESCAPE] },
    ],
  };

  const CHARACTER: Mode = {
    scope: "string",
    begin: /'(?=\\|[^'\\\n]')/,
    end: /'/,
    contains: [ESCAPE],
    relevance: 0,
  };

  const NUMBER: Mode = {
    scope: "number",
    relevance: 0,
    variants: [
      { match: /#[0-9A-Fa-f_]+/ },
      { match: /\b0[xX][0-9A-Fa-f_]+/ },
      { match: /\b0[bB][01_]+/ },
      { match: /\b0[tT][0-7_]+/ },
      { match: /\b0[dD][0-9_]+/ },
      { match: /\b\d[\d_]*(?:\.\d+)?(?:[eE][-+]?\d+)?/ },
      { match: /\B\.\d+(?:[eE][-+]?\d+)?/ },
    ],
  };

  // Consuming the slice operator stops the ".3" in "s[1..3]" being read as
  // a number.
  const SLICE: Mode = {
    match: /\.\./,
    relevance: 0,
  };

  const LINE_COMMENT: Mode = hljs.COMMENT(/--/, /$/);

  // Block comments can be nested
  const BLOCK_COMMENT: Mode = hljs.COMMENT(/\/\*/, /\*\//, {
    contains: ["self"],
  });

  const SHEBANG: Mode = {
    scope: "meta",
    begin: /^#!/,
    end: /$/,
    relevance: 0,
  };

  // The path after include is a file name, so "sequence" in
  // "include std/sequence.e" must not be highlighted as a type.
  const INCLUDE: Mode = {
    match: [/\binclude/, /[ \t]+/, /"[^"\n]*"|[^\s"]+/],
    scope: { 1: "keyword", 3: "string" },
    relevance: 3,
  };

  const DEFINITION: Mode = {
    match: [/\b(?:function|procedure|type)/, /[ \t]+/, /[A-Za-z_]\w*/],
    scope: { 1: "keyword", 3: "title.function" },
  };

  // Every routine, if, loop and switch ends with "end <keyword>",
  // which no other common language has.
  const BLOCK_END: Mode = {
    match:
      /\bend[ \t]+(?:function|procedure|type|if|for|while|loop|switch|ifdef)\b/,
    scope: "keyword",
    relevance: 3,
  };

  return {
    name: "Euphoria",
    aliases: ["openeuphoria", "eu"],
    keywords: {
      keyword: KEYWORDS,
      type: TYPES,
      built_in: BUILT_INS,
      literal: LITERALS,
    },
    contains: [
      SHEBANG,
      LINE_COMMENT,
      BLOCK_COMMENT,
      STRING,
      CHARACTER,
      SLICE,
      NUMBER,
      INCLUDE,
      BLOCK_END,
      DEFINITION,
    ],
  };
}
