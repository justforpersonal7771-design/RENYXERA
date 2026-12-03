-- Question text corrections found by the second review audit (3 Dec 2026). No key changes. Safe to re-run: each statement only
-- touches a row whose text still holds the old wording. Owner runs it once in the Supabase SQL editor.
-- The same fixes are already in data/Aggregated_Output.json (and so in the public bank built from it).

-- 2026 FN Q46: options C and D lost the prime. f(x) = -(|x/2| - x)^2 is differentiable everywhere; it is f' that is continuous with a corner at 0.
update public.question_options set text = '\( f'' \) continuous over \( \mathbb{R} \)'
where question_id = 'GATE_CS_2026_FN_Q46' and option_id = 'C' and text = '\( f \) continuous over \( \mathbb{R} \)';
update public.question_options set text = '\( f'' \) is not differentiable over \( \mathbb{R} \)'
where question_id = 'GATE_CS_2026_FN_Q46' and option_id = 'D' and text = '\( f \) is not differentiable over \( \mathbb{R} \)';

-- 2020 FN Q35: option C repeated option A's wording.
update public.question_options set text = 'II only'
where question_id = 'GATE_CS_2020_FN_Q35' and option_id = 'C' and text = 'I only';

-- 2025 AN Q50 option D: the left side (A + B' + D')(C + D)(A' + C + D)(A + B + D') is true exactly at ABCD = 0010, 0110, 1001, 1010, 1011, 1101, 1110, 1111,
-- which is AD + CD'. The printed right side had a spurious overline on A. The key (B, C, D) stays.
update public.question_options set text = replace(text, '= \overline{A}D + C\overline{D}', '= AD + C\overline{D}')
where question_id = 'GATE_CS_2025_AN_Q50' and option_id = 'D' and text like '%= \overline{A}D + C\overline{D}%';
