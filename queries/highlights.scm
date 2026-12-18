(comment) @comment
(keyword) @keyword
(special_keywords) @keyword.directive
; PRINT division specifications
(printkeywords) @keyword

; Division keywords
[
  (target_keyword)
  (define_keyword)
  (setup_keyword)
  (select_keyword)
  (sort_keyword)
  (letter_keyword)
  (print_keyword)
  (total_keyword)
] @keyword

; Block delimiters
(start_block) @keyword
(end_block) @keyword
(field_name) @variable.member
(record_type) @type
(include_statement) @keyword.import
(string_literal) @string
(data_type) @type
(array_type) @type
(number) @number

(procedure_call) @keyword

(procedure_call
  procedure_name: (identifier) @function.call)

(procedure_definition) @keyword
(while_statement) @keyword.repeat
(for_loop) @keyword.repeat
(forrecord) @keyword.repeat
(forrecordwith) @keyword.repeat
(foreachdoend) @keyword.repeat

(if_statement) @keyword.conditional

(date) @string.special
(rate) @number
(money) @constant.numeric
(poweron_function) @function.builtin
(setexp) @function

; Keep general identifier fallback last so more specific captures win
(identifier) @variable
(not_keyword) @keyword
