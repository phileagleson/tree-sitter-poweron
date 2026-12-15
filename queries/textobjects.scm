; Procedures

(procedure_definition) @function.outer

(procedure_definition
  (identifier)
  .
  (statement)+ @function.inner
  .
  (end_block))

; IF statements

(if_statement) @conditional.outer

; IF / ELSE inner bodies

(if_statement
  (start_block)
  .
  (statement)+ @conditional.inner
  .
  (end_block))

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
    (statement)+ @loop.inner
    .
    (end_block)))

(while_statement
  (start_block)
  .
  (statement)+ @loop.inner
  .
  (end_block))

; DO / END blocks

(_
  (start_block) @block.outer
  (statement)* @block.outer
  (end_block) @block.outer)

(_
  (start_block)
  .
  (statement)+ @block.inner
  .
  (end_block))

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
