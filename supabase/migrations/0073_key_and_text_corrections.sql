-- Key and text corrections from the second full review pass (3 Dec 2026). Safe to re-run. Owner runs it once in the Supabase SQL editor.
-- The same fixes are already in data/Aggregated_Output.json.

-- 2023 FN Q27 (which scheduling algorithms can cause starvation): first-in first-out serves every process in arrival order, so no process waits forever. Priority scheduling and shortest job first can starve. Key C, D (A removed).
update public.question_answers set correct_option_ids = '{C,D}' where question_id = 'GATE_CS_2023_FN_Q27';

-- 2021 FN Q3 (circular sheet folded twice and punched): unfolding by reflection across both fold lines gives wide horizontal slots at the top and bottom and narrow vertical slots at left and right (picture C). The bank key A had the proportions swapped; ExamSIDE's published solution also gives C.
update public.question_answers set correct_option_ids = '{C}' where question_id = 'GATE_CS_2021_FN_Q3';

-- Text: 2026 AN Q35 character classes printed with spaces.
update public.questions set question_text = replace(replace(question_text, '[A - Za - z]', '[A-Za-z]'), '[0 - 9]', '[0-9]') where id = 'GATE_CS_2026_AN_Q35';
-- Text: 2020 FN Q3 stem did not say the numbers form a geometric progression.
update public.questions set question_text = question_text || ' (The numbers P, Q, R, S, T form a geometric progression.)' where id = 'GATE_CS_2020_FN_Q3' and question_text not like '%geometric progression%';
-- Typos.
update public.questions set question_text = replace(question_text, 'macoutrients', 'macronutrients') where id = 'GATE_CS_2024_FN_Q5';
update public.questions set question_text = replace(question_text, 'the unpainted are available', 'the unpainted area available') where id = 'GATE_CS_2020_FN_Q5';
update public.questions set question_text = replace(question_text, 'such that that', 'such that') where id = 'GATE_CS_2017_FN_Q02';
