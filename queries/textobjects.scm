; Procedures

(procedure_definition) @function.outer

(procedure_definition
  (identifier)
  .
  (statement) @_start
  (statement)* @_end
  .
  (end_block)
  (#make-range! "function.inner" @_start @_end))

; IF statements

(if_statement) @conditional.outer

; IF / ELSE inner bodies

(if_statement
  (start_block)
  .
  (statement) @_start
  (statement)* @_end
  .
  (end_block)
  (#make-range! "conditional.inner" @_start @_end))

(if_statement
  (then)
  .
  (statement) @conditional.inner)

(if_statement
  (else)
  .
  (statement) @conditional.inner)

; Loops

[
  (for_statement)
  (while_statement)
] @loop.outer

; Loop inner bodies

(for_statement
  (_
    (start_block)
    .
    (statement) @_start
    (statement)* @_end
    .
    (end_block)
    (#make-range! "loop.inner" @_start @_end)))

(while_statement
  (start_block)
  .
  (statement) @_start
  (statement)* @_end
  .
  (end_block)
  (#make-range! "loop.inner" @_start @_end))

; DO / END blocks

(_
  (start_block) @_start
  (end_block) @_end
  (#make-range! "block.outer" @_start @_end))

(_
  (start_block)
  .
  (statement) @_start
  (statement)* @_end
  .
  (end_block)
  (#make-range! "block.inner" @_start @_end))

; Divisions

[
  (target_division)
  (define_division)
  (setup_division)
  (select_division)
  (sort_division)
  (print_division)
  (letter_division)
  (total_division)
] @division.outer

; Inner division contents
; Exclude the opening declaration and closing END

([
  (define_division)
  (setup_division)
  (select_division)
  (sort_division)
  (print_division)
  (letter_division)
  (total_division)
] @division.inner
  (#offset! @division.inner 1 0 -1 0))

; Comments

(comment) @comment.outer

; Comment contents without brackets

((comment) @comment.inner
  (#offset! @comment.inner 0 1 0 -1))

; Variable declarations

(variable_declaration) @variable.outer

(identifier) @variable.inner

; Function arguments

(argument_list
  param: (_) @parameter.inner)

(argument_list
  param: (_) @parameter.outer)
