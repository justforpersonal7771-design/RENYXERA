-- TOC answer keys verified by recomputation and against the pictures (2 Dec 2026). Safe to re-run. Owner runs it once in the Supabase SQL editor.
-- The same fixes are already in data/Aggregated_Output.json and public/data/questions.json.

-- 2025 FN Q44 (alpha beta alpha): alpha may be one symbol, so L1 = same first and last symbol with length >= 3 and L2 = a(a+b)+a. Both regular: option A.
update public.question_answers set correct_option_ids = '{A}' where question_id = 'GATE_CS_2025_FN_Q44';

-- 2021 FN Q26 (ends with 011): figure (d) loops on 1 from the accepting state and so accepts 0111. Figure (a) is the correct DFA: option A.
update public.question_answers set correct_option_ids = '{A}' where question_id = 'GATE_CS_2021_FN_Q26';

-- 2021 AN Q18 option D: printed w x x w^R w^R (not context-free); the paper has w x x^R w^R. The key B, C, D stays.
update public.question_options set text = replace(text, 'wxxw^R w^R', 'wxx^Rw^R') where question_id = 'GATE_CS_2021_AN_Q18' and option_id = 'D';
