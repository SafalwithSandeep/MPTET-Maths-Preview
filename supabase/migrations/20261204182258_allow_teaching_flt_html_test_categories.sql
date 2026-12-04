-- Keep the HTML test category constraint aligned with the Admin upload options.
ALTER TABLE public.html_tests DROP CONSTRAINT html_tests_category_check;
ALTER TABLE public.html_tests
  ADD CONSTRAINT html_tests_category_check
  CHECK (category = ANY (ARRAY['mock'::text, 'pyq'::text, 'flt-teaching'::text, 'flt-no-teaching'::text]));
