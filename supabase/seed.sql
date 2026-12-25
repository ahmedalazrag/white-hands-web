-- ============================================================================
-- White Hands Charity Association (جمعية أيادي بيضاء الخيرية)
-- Phase 2: Idempotent Initial Data Seed from Cleaned Phase 1 Institutional Data
-- Run AFTER supabase/schema.sql in Supabase SQL Editor
-- ============================================================================

-- 1. SITE SETTINGS (Singleton row id = 'main')
INSERT INTO public.site_settings (
  id,
  hero_badge_ar, hero_badge_en,
  hero_title_ar, hero_title_en,
  hero_subtitle_ar, hero_subtitle_en,
  hero_caption_ar, hero_caption_en,
  hero_image_url,
  intro_eyebrow_ar, intro_eyebrow_en,
  intro_title_ar, intro_title_en,
  intro_lead_ar, intro_lead_en,
  intro_body_ar, intro_body_en,
  vision_ar, vision_en,
  mission_ar, mission_en,
  stats,
  profile_pdf_url
) VALUES (
  'main',
  'ولاية القضارف، السودان — عمل إنساني وتنموي مؤسسي', 'Gedaref State, Sudan — Institutional Humanitarian & Development Action',
  'معاً نصنع الأمل ونبني صمود المجتمعات في القضارف', 'Together Building Resilience, Dignity, and Hope Across Gedaref',
  'جمعية أيادي بيضاء الخيرية منظمة طوعية وطنية مسجلة رسمياً، تعمل في ولاية القضارف منذ عام 2018 في قطاعات الإغاثة والأمن الغذائي، الرعاية والتوعية الصحية، التعليم، والتمكين الاجتماعي والاقتصادي وفق أعلى معايير الشفافية والمساءلة.', 'White Hands Charity Association is a registered national humanitarian NGO operating in Gedaref State, Sudan since 2018, advancing Relief & Food Security, Healthcare & Awareness, Education, and Social & Economic Empowerment with strict accountability.',
  'متطوع من جمعية أيادي بيضاء الخيرية خلال فعالية دعم نفسي واجتماعي وترفيهي للأطفال بولاية القضارف', 'A White Hands Charity Association volunteer preparing a psychosocial and community recreation activity in Gedaref State',
  '/media/hero.jpg',
  'الهوية المؤسسية والعمل الميداني', 'Institutional Identity & Field Presence',
  'رسالة إنسانية متجذرة في مجتمع القضارف', 'A Humanitarian Mission Rooted in the Communities of Gedaref',
  'تأسست جمعية أيادي بيضاء الخيرية عام 2018 بجهود أبناء وبنات المجتمع المحلي في ولاية القضارف، وسُجلت رسمياً لدى مفوضية العون الإنساني بالولاية في يناير 2021 لتجمع بين الاستجابة الإنسانية العاجلة والمسارات التنموية المستدامة.', 'Founded in 2018 by community members in Gedaref State and officially registered with the Humanitarian Aid Commission in January 2021, White Hands Charity Association bridges urgent humanitarian relief with long-term community resilience.',
  'بدأت الجمعية مسيرتها ببرامج التكافل الموسمي، ودعم طلاب المدارس والشهادة الثانوية، وتمكين النساء المعيلات. ومع موجات النزوح التي شهدتها الولاية منذ عام 2023، وجّهت الجمعية ثقلها الميداني للاستجابة الطارئة في مراكز الإيواء وعلى امتداد الطريق القومي، ونفّذت تدخلات إغاثية مشتركة مع منظمات دولية ومبادرات مجتمعية وشبابية.', 'The Association began with seasonal social solidarity, school and Secondary Certificate student support, and women''s livelihood empowerment. Following the displacement waves entering Gedaref since 2023, it mobilized its field capacity for emergency response in shelter centers and along the national highway, executing joint interventions with international organizations and youth initiatives.',
  'مجتمع متكافل تُصان فيه كرامة الأسر المحتاجة، وتتوفر فيه الاحتياجات الأساسية من غذاء وصحة وتعليم وسبل كسب عيش.', 'A cohesive community in which the dignity of vulnerable families is upheld, and essential needs in food, healthcare, education, and sustainable livelihoods are met.',
  'تنفيذ برامج إغاثية وتنموية منظّمة في ولاية القضارف، تعتمد على الحصر الميداني الدقيق، والشراكات الموثوقة، والشفافية في إدارة الموارد وتوجيهها لمستحقيها.', 'Delivering structured humanitarian relief and development programs across Gedaref State grounded in rigorous field assessment, trusted partnerships, and transparent stewardship of resources.',
  '[{"id":"beneficiaries","value":"35,000+","numericValue":35000,"suffix":"+","label":{"ar":"مستفيد","en":"Beneficiaries Reached"},"detail":{"ar":"من الأسر النازحة والمتعففة والطلاب والنساء في ولاية القضارف","en":"Displaced families, vulnerable households, students, and women across Gedaref"}},{"id":"projects","value":"14","numericValue":14,"suffix":"","label":{"ar":"مشروعاً وبرنامجاً ميدانياً","en":"Verified Field Projects"},"detail":{"ar":"11 مشروعاً مكتملاً و3 برامج سنوية مستمرة منذ 2018","en":"11 completed interventions and 3 ongoing annual programs since 2018"}},{"id":"sectors","value":"4","numericValue":4,"suffix":"","label":{"ar":"قطاعات إنسانية وتنموية","en":"Core Program Sectors"},"detail":{"ar":"الإغاثة والأمن الغذائي، الصحة، التعليم، والتمكين الاقتصادي","en":"Relief & Food Security, Healthcare, Education, and Economic Empowerment"}},{"id":"years","value":"8+","numericValue":8,"suffix":"+","label":{"ar":"سنوات من العمل الميداني منذ 2018","en":"Years of Field Action Since 2018"},"detail":{"ar":"حضور متواصل في مراكز الإيواء والقرى الريفية والمرافق الصحية","en":"Continuous presence in shelters, rural villages, and health facilities"}}]'::jsonb,
  '/white-hands-profile-2027.pdf'
)
ON CONFLICT (id) DO UPDATE SET
  hero_badge_ar = EXCLUDED.hero_badge_ar,
  hero_badge_en = EXCLUDED.hero_badge_en,
  hero_title_ar = EXCLUDED.hero_title_ar,
  hero_title_en = EXCLUDED.hero_title_en,
  hero_subtitle_ar = EXCLUDED.hero_subtitle_ar,
  hero_subtitle_en = EXCLUDED.hero_subtitle_en,
  hero_caption_ar = EXCLUDED.hero_caption_ar,
  hero_caption_en = EXCLUDED.hero_caption_en,
  hero_image_url = EXCLUDED.hero_image_url,
  intro_eyebrow_ar = EXCLUDED.intro_eyebrow_ar,
  intro_eyebrow_en = EXCLUDED.intro_eyebrow_en,
  intro_title_ar = EXCLUDED.intro_title_ar,
  intro_title_en = EXCLUDED.intro_title_en,
  intro_lead_ar = EXCLUDED.intro_lead_ar,
  intro_lead_en = EXCLUDED.intro_lead_en,
  intro_body_ar = EXCLUDED.intro_body_ar,
  intro_body_en = EXCLUDED.intro_body_en,
  vision_ar = EXCLUDED.vision_ar,
  vision_en = EXCLUDED.vision_en,
  mission_ar = EXCLUDED.mission_ar,
  mission_en = EXCLUDED.mission_en,
  stats = EXCLUDED.stats,
  profile_pdf_url = EXCLUDED.profile_pdf_url;

-- 2. PROJECTS (14 Verified Field Projects)
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792291169167', 'rapid-response-emergencies', 'relief'::project_sector, 'completed'::project_status,
  'مشروع الاستجابة السريعة لحالات الطوارئ', 'Rapid Response Project for Emergencies',
  'استجابة إنسانية طارئة بالشراكة مع منظمة ريس (REAS) لتقديم الإغاثة العاجلة للفارين والنازحين على امتداد الطريق القومي ومراكز الاستقبال، تضمنت توزيع الوجبات الغذائية الجاهزة ومياه الشرب النظيفة وتوزيع حقائب الكرامة المخصصة للنساء والفتيات في سن الإنجاب.', 'An emergency humanitarian response carried out in partnership with REAS Organization, delivering urgent relief to fleeing and displaced persons along the national highway and transit centers, providing meals, safe drinking water, and Dignity Kits for women and adolescent girls.',
  'ولاية القضارف — الطريق القومي ومعسكرات النزوح', 'Gedaref State — National Highway & Displacement Shelters',
  '2024', '2024',
  'بالشراكة مع منظمة ريس (REAS)', 'In Partnership with REAS Organization',
  'النازحون الجدد على الطريق القومي والنساء والفتيات بمراكز الإيواء', 'Newly displaced transit populations along highway routes, women, and adolescent girls',
  ARRAY['توزيع الوجبات الغذائية الجاهزة للنازحين على امتداد الطريق القومي', 'تأمين مياه الشرب النظيفة وسقيا المياه في نقاط التجمع ومراكز الاستقبال', 'توزيع حقائب الكرامة المخصصة للنساء والفتيات في سن الإنجاب لتغطية احتياجاتهن الشخصية والصحية']::text[], ARRAY['Distribute emergency food rations to displaced individuals traveling along national highway routes', 'Provide clean drinking water and water trucking at transit hubs and reception points', 'Deliver Dignity Kits tailored for women and adolescent girls to maintain personal hygiene and wellbeing']::text[],
  NULL, TRUE, 2024, 1, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792290061433', 'ramadan-food-basket-project', 'relief'::project_sector, 'ongoing'::project_status,
  'مشروع الحقيبة الرمضانية (كيس الصائم)', 'Ramadan Food Basket Project',
  'مبادرة موسمية سنوية مستمرة منذ عام 2018 تهدف إلى توزيع السلال الغذائية الأساسية على الأسر المتعففة والأشد حاجة في ولاية القضارف لتأمين احتياجاتها التموينية خلال شهر رمضان المبارك وتعزيز التكافل الاجتماعي.', 'A permanent annual seasonal food assistance initiative active since 2018, distributing essential household food baskets to vulnerable families across Gedaref State during Ramadan to strengthen food security and social solidarity.',
  'ولاية القضارف', 'Gedaref State',
  '2018 – 2026', '2018–2026',
  'جمعية أيادي بيضاء الخيرية', 'White Hands Charity Association',
  'الأسر المتعففة والفئات الهشة بولاية القضارف', 'Vulnerable and low-income households across Gedaref State',
  ARRAY['تأمين المواد التموينية الأساسية للأسر المتعففة خلال شهر رمضان', 'تعزيز قيم التكافل والتراحم الاجتماعي بين أفراد المجتمع', 'تخفيف الضغوط المعيشية والاقتصادية عن الفئات الأكثر احتياجاً']::text[], ARRAY['Secure staple food supplies for vulnerable households during Ramadan', 'Promote community cohesion and social solidarity', 'Alleviate socioeconomic pressure on families in need']::text[],
  NULL, TRUE, 2026, 2, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792290235817', 'ramadan-communal-iftars', 'relief'::project_sector, 'ongoing'::project_status,
  'مشروع إفطارات الصائمين الرمضانية', 'Ramadan Communal Iftars',
  'مشروع إغاثي موسمي مستمر منذ 2018 لتنظيم موائد الإفطار الجماعية وتوزيع وجبات الإفطار الساخنة يومياً على الصائمين من الفئات الضعيفة والنازحين في المعسكرات وعابري السبيل في ولاية القضارف طوال أيام شهر رمضان.', 'An ongoing seasonal meal distribution program active since 2018, providing daily cooked hot iftar meals and community dining for vulnerable individuals, displaced families in camps, and travelers throughout Ramadan across Gedaref State.',
  'ولاية القضارف', 'Gedaref State',
  '2018 – 2026', '2018–2026',
  'جمعية أيادي بيضاء الخيرية', 'White Hands Charity Association',
  'الصائمون من الفئات الضعيفة، النازحون في المعسكرات، وعابرو السبيل', 'Vulnerable fasting individuals, displaced persons in camps, and travelers',
  ARRAY['تأمين وجبات إفطار متكاملة يومياً للمستحقين والمستفيدين', 'ترسيخ مظاهر التكافل الاجتماعي في المجتمع المحلي', 'تقديم الدعم الغذائي لعابري السبيل والأسر النازحة في المعسكرات']::text[], ARRAY['Provide daily nutritious iftar meals to targeted beneficiaries', 'Foster local community solidarity during the holy month', 'Support daily wage workers, displaced households, and travelers with hot meals']::text[],
  NULL, TRUE, 2026, 3, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792290485688', 'eid-al-fitr-joy-project', 'relief'::project_sector, 'ongoing'::project_status,
  'مشروع فرحة عيد الفطر', 'Eid al-Fitr Joy Project',
  'مبادرة سنوية مستمرة منذ 2018 لتوزيع كسوة العيد وتنظيم فعاليات ترفيهية ودعم نفسي للأطفال المرضى المنومين بمستشفى الأطفال بالقضارف وأطفال مراكز الإيواء والأسر المتعففة.', 'An ongoing annual humanitarian initiative active since 2018, providing Eid clothing to vulnerable children and families in shelter centers and Gedaref Pediatric Hospital, accompanied by recreational and psychosocial activities for hospitalized children.',
  'ولاية القضارف — مستشفى الأطفال ومراكز الإيواء', 'Gedaref State — Pediatric Hospital & Shelters',
  '2018 – 2026', '2018–2026',
  'جمعية أيادي بيضاء الخيرية', 'White Hands Charity Association',
  'الأطفال المرضى بمستشفى الأطفال وأطفال مراكز الإيواء والأسر المتعففة', 'Hospitalized children, children in shelter centers, and vulnerable families',
  ARRAY['توزيع كسوة العيد على الأطفال في مستشفى الأطفال ومراكز الإيواء', 'تنظيم برامج ترفيهية وفعاليات دعم نفسي للأطفال المنومين', 'إدخال الفرحة والسرور على الأسر وتخفيف الأعباء المعيشية خلال فترة العيد']::text[], ARRAY['Distribute Eid clothing to children at the pediatric hospital and displacement shelters', 'Organize recreational and psychosocial activities for hospitalized children', 'Bring joy to vulnerable families and reduce seasonal living expenses']::text[],
  NULL, TRUE, 2026, 4, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792290685320', 'eid-joy-recreation-day-abayou-camp', 'relief'::project_sector, 'completed'::project_status,
  'مشروع فرحة العيد واليوم الترفيهي الميداني — معسكر أبايو', 'Eid Joy & Community Recreation Day — Abayou Camp',
  'نشاط إنساني وترفيهي ميداني نُفذ في معسكر أبايو للنازحين بالقضارف، تضمن توزيع الملابس الجديدة للنساء والأطفال وإقامة يوم ترفيهي مفتوح لتقديم الدعم النفسي والاجتماعي للأسر خلال أيام العيد.', 'A community-level humanitarian initiative executed at Abayou Displacement Camp in Gedaref, incorporating new clothing distributions for women and children alongside an open recreational day providing psychosocial relief during Eid.',
  'ولاية القضارف — معسكر أبايو للنازحين', 'Gedaref State — Abayou Displacement Camp',
  '2026', '2026',
  'جمعية أيادي بيضاء الخيرية', 'White Hands Charity Association',
  'النساء والأطفال والأسر المقيمة بمعسكر أبايو للنازحين', 'Women, children, and displaced families in Abayou Camp',
  ARRAY['توزيع الملابس الجديدة للنساء والأطفال في معسكر أبايو', 'تنظيم يوم ترفيهي مفتوح وأنشطة تفاعلية للأطفال', 'تقديم الدعم النفسي والاجتماعي للأسر النازحة والتخفيف من وطأة الظروف الإنسانية']::text[], ARRAY['Distribute new clothing items to women and children residing in Abayou Camp', 'Organize an interactive open recreational program for displaced children', 'Provide psychosocial support to displaced households during festive holidays']::text[],
  '/media/hero.jpg', FALSE, 2026, 5, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792291410983', 'emergency-meals-water-shelters-phase-2', 'relief'::project_sector, 'completed'::project_status,
  'برنامج الإطعام وتوفير المياه بمراكز النزوح — المرحلة الثانية', 'Emergency Meals & Water Distribution — Shelters (Phase II)',
  'تدخل إغاثي نفذته الجمعية بالشراكة مع مبادرة الواحد يورو بفرنسا لتقديم الدعم الغذائي المستعجل وتأمين وجبات مطهية بصورة منتظمة وتوزيع مياه الشرب النظيفة لسد العجز المائي في مراكز الإيواء المختلفة بولاية القضارف.', 'An emergency relief project implemented in partnership with One Euro Initiative France, providing regular cooked meals and clean drinking water distributions to address acute shortages across displacement shelters in Gedaref State.',
  'ولاية القضارف — معسكرات ومراكز النزوح', 'Gedaref State — Displacement Shelters',
  '2024', '2024',
  'بالشراكة مع مبادرة الواحد يورو بفرنسا', 'In Partnership with One Euro Initiative France',
  'النازحون والأسر المتضررة بمراكز الإيواء', 'Displaced individuals and vulnerable households in shelters',
  ARRAY['توفير وجبات غذائية مطهية بصورة منتظمة للأسر داخل مراكز الإيواء', 'تأمين وتوزيع مياه الشرب النظيفة لسد العجز المائي في المعسكرات', 'تخفيف وطأة الظروف المعيشية القاسية عن المتضررين من النزاع']::text[], ARRAY['Supply regular cooked meals to displaced households in shelter centers', 'Distribute clean drinking water to address camp water shortages', 'Mitigate acute humanitarian hardship for conflict-affected populations']::text[],
  NULL, FALSE, 2024, 6, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792291614878', 'food-assistance-religious-institute-center', 'relief'::project_sector, 'completed'::project_status,
  'المشروع الغذائي لمتضرري الحرب — مركز المعهد الديني', 'Food Assistance Project for Conflict-Affected Families — Religious Institute Center',
  'مشروع إغاثي ميداني نُفذ بالشراكة مع تنسيقية المبادرات الشبابية، ركّز على تأمين الإسناد الغذائي المنتظم وتوزيع الوجبات اليومية للأسر والأطفال والنساء وكبار السن المستضافين في مركز إيواء المعهد الديني بالقضارف.', 'A targeted humanitarian food project executed in partnership with Youth Initiatives Coordination, providing regular food assistance and daily cooked meals to conflict-affected families, children, women, and elderly residents sheltered at the Religious Institute facility in Gedaref.',
  'ولاية القضارف — مركز إيواء المعهد الديني', 'Gedaref State — Religious Institute Shelter Center',
  '2024', '2024',
  'بالشراكة مع تنسيقية المبادرات الشبابية', 'In Partnership with Youth Initiatives Coordination',
  'الأسر النازحة والمتضررة من الحرب في مركز المعهد الديني', 'Conflict-affected displaced families sheltered at the Religious Institute Center',
  ARRAY['توفير الإسناد الغذائي المنتظم للأسر المستضافة في مركز المعهد الديني', 'تلبية الاحتياجات التغذوية اليومية للأطفال والنساء وكبار السن في المركز', 'تعزيز الشراكة الميدانية مع المبادرات الشبابية الفاعلة لخدمة المتضررين']::text[], ARRAY['Provide sustained food support to families residing at the Religious Institute Center', 'Meet daily dietary requirements for children, women, and elderly individuals', 'Strengthen operational coordination with youth initiatives in crisis response']::text[],
  NULL, FALSE, 2024, 7, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792291912981', 'continuous-meal-food-security-program', 'relief'::project_sector, 'completed'::project_status,
  'برنامج الإطعام والأمن الغذائي المستمر للنازحين', 'Continuous Meal & Food Security Assistance Program',
  'برنامج إنساني ممتد نفذته جمعية أيادي بيضاء الخيرية لتأمين الوجبات الغذائية والإسناد التمويني للأسر الوافدة والنازحين في مراكز الإيواء المختلفة بولاية القضارف والحد من الفجوة الغذائية في ظل استمرار الأزمة.', 'An extended humanitarian program implemented by White Hands Charity Association to secure meal supplies and food relief for newly arrived and displaced families across shelters in Gedaref State, bridging persistent household food gaps.',
  'ولاية القضارف — معسكرات ومراكز النزوح', 'Gedaref State — Displacement Shelters',
  '2023 – 2026', '2023–2026',
  'جمعية أيادي بيضاء الخيرية', 'White Hands Charity Association',
  'النازحون والأسر الأشد هشاشة في مراكز الإيواء', 'Displaced households in Gedaref temporary shelters',
  ARRAY['ضمان استمرارية توفير الوجبات الغذائية للنازحين في مراكز الإيواء', 'الاستجابة السريعة لاحتياجات الأسر الوافدة حديثاً إلى ولاية القضارف', 'الحد من الفجوة الغذائية وتعزيز صمود الأسر المتضررة من النزاع']::text[], ARRAY['Maintain continuous meal assistance for displaced persons across shelter locations', 'Provide rapid emergency food response for newly arrived displaced households', 'Bridge household nutritional gaps and build resilience for conflict-affected populations']::text[],
  NULL, FALSE, 2025, 8, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792290948736', 'emergency-meal-distribution-shelters-phase-1', 'relief'::project_sector, 'completed'::project_status,
  'برنامج الإطعام الطارئ بمراكز النزوح — المرحلة الأولى', 'Emergency Meal Distribution — Displacement Shelters (Phase I)',
  'تدخل إغاثي طارئ مبكر لمقابلة موجات النزوح نُفذ بالشراكة مع منظمة أصدقاء السلام والتنمية، لتأمين وتوزيع الوجبات الغذائية المطهية والجاهزة والمطابقة لمعايير النظافة والسلامة للنازحين المقيمين في مراكز الإيواء بولاية القضارف.', 'An early emergency relief intervention implemented in partnership with Friends of Peace and Development Organization, delivering hygienic daily prepared hot meals to displaced populations across temporary shelters in Gedaref State.',
  'ولاية القضارف — مراكز الإيواء', 'Gedaref State — Displacement Shelters',
  '2023', '2023',
  'بالشراكة مع منظمة أصدقاء السلام والتنمية', 'In Partnership with Friends of Peace and Development Organization',
  'الأسر النازحة في مراكز الإيواء بالقضارف', 'Displaced households in Gedaref temporary shelters',
  ARRAY['سد الاحتياجات التغذوية العاجلة للأسر المتأثرة بموجات النزوح', 'تأمين وجبات غذائية يومية جاهزة ومطابقة لمعايير النظافة والسلامة', 'تخفيف المعاناة الإنسانية عن الأسر المستضافة في مراكز الإيواء']::text[], ARRAY['Address immediate nutritional needs of families displaced by conflict', 'Ensure daily distribution of hygienic cooked food rations', 'Ease humanitarian distress among families hosted in temporary shelter facilities']::text[],
  NULL, FALSE, 2023, 9, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792294166298', 'pink-october-community-awareness-gheraiqana', 'health'::project_sector, 'completed'::project_status,
  'حملة أكتوبر الوردي للتوعية الصحية الميدانية — قرية غريقانة', 'Pink October Community Health Awareness Campaign — Gheraiqana Village',
  'حملة توعوية صحية ميدانية نفذتها الجمعية في قرية غريقانة بولاية القضارف، ركزت على إيصال رسائل التثقيف الصحي لنساء وفتيات القرية وتعريفهن بأهمية الكشف المبكر عن سرطان الثدي وعلاماته التحذيرية وآليات الفحص الذاتي والوقاية.', 'A community health outreach campaign conducted in Gheraiqana village, Gedaref State, delivering vital health education to rural women and girls regarding breast cancer early detection, warning signs, self-examination practices, and preventive measures.',
  'ولاية القضارف — قرية غريقانة', 'Gedaref State — Gheraiqana Village',
  '2024', '2024',
  'جمعية أيادي بيضاء الخيرية', 'White Hands Charity Association',
  'النساء والفتيات في قرية غريقانة والمناطق الريفية المجاورة', 'Women and adolescent girls in Gheraiqana village and adjacent rural localities',
  ARRAY['إيصال برامج التوعية الصحية والوقائية للمجتمعات الريفية في ولاية القضارف', 'تثقيف نساء القرية بآليات الفحص الذاتي وأهمية الكشف المبكر', 'كسر حواجز التردد ونشر المعرفة الصحية لتعزيز سلامة وصحة المرأة الريفية']::text[], ARRAY['Extend preventive healthcare and awareness initiatives to rural communities in Gedaref State', 'Educate rural women on self-examination practices and the necessity of early screening', 'Address social hesitation and disseminate health knowledge to support rural women''s wellbeing']::text[],
  NULL, TRUE, 2024, 10, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792293971906', 'pink-october-breast-cancer-awareness-event', 'health'::project_sector, 'completed'::project_status,
  'فعالية أكتوبر الوردي للتوعية بسرطان الثدي — كلية العلوم الصحية', 'Pink October Breast Cancer Awareness Event — College of Health Sciences',
  'فعالية توعوية ومجتمعية نظمتها الجمعية تزامناً مع الشهر العالمي للتوعية بسرطان الثدي (أكتوبر الوردي) بكلية العلوم الصحية، بحضور والي ولاية القضارف وأعضاء حكومة الولاية، لرفع الوعي بالكشف المبكر وحشد الدعم الرسمي لبرامج صحة المرأة.', 'An advocacy and health education event organized by the Association at the College of Health Sciences for Breast Cancer Awareness Month (Pink October), attended by the Governor of Gedaref State and state government leadership to promote early detection and mobilize official support for women''s health.',
  'ولاية القضارف — كلية العلوم الصحية', 'Gedaref State — College of Health Sciences',
  '2023', '2023',
  'بتنسيق ومشاركة رسمية مع حكومة ولاية القضارف', 'In Official Coordination with Gedaref State Government',
  'نساء وفتيات المجتمع المحلي والقيادات التنفيذية والمجتمعية بولاية القضارف', 'Local women, girls, and executive and community stakeholders across Gedaref State',
  ARRAY['رفع الوعي المجتمعي بأهمية الكشف المبكر عن سرطان الثدي وطرق الفحص الذاتي', 'حشد الدعم والمناصرة الرسمية من قيادة ولاية القضارف لبرامج صحة المرأة', 'تعزيز التثقيف الصحي الوقائي وتشجيع المراجعة الطبية الدورية للمراكز الصحية']::text[], ARRAY['Raise community awareness regarding early detection of breast cancer and self-examination', 'Mobilize official advocacy and support from Gedaref State leadership for women''s health initiatives', 'Promote preventive health education and encourage regular clinical check-ups']::text[],
  NULL, FALSE, 2023, 11, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792289313994', 'free-secondary-certificate-academic-revision', 'education'::project_sector, 'completed'::project_status,
  'برنامج التركيز الأكاديمي المجاني لطلاب الشهادة الثانوية', 'Free Secondary Certificate Academic Revision Program',
  'مبادرة تعليمية لتهيئة بيئة أكاديمية متكاملة لطلاب الشهادة الثانوية السودانية في ولاية القضارف، عبر تجهيز قاعات للمراجعات النهائية وتقديم حصص دراسية مكثفة بالتعاون مع نخبة من المعلمين وإجراء امتحانات تجريبية مجانية لرفع جاهزية الطلاب.', 'An educational initiative providing a comprehensive academic revision environment for Sudanese Secondary Certificate students in Gedaref State, including equipped study halls, intensive revision sessions with experienced volunteer teachers, and free mock examinations.',
  'ولاية القضارف', 'Gedaref State',
  '2021 – 2023', '2021–2023',
  'جمعية أيادي بيضاء الخيرية', 'White Hands Charity Association',
  'طلاب وطالبات الشهادة الثانوية السودانية بولاية القضارف', 'Sudanese Secondary Certificate students across Gedaref State',
  ARRAY['توفير قاعات مهيأة ومجهزة للمراجعات والتركيز الأكاديمي', 'تقديم حصص مراجعة شاملة لجميع المقررات بالتعاون مع معلمين أكفاء', 'تنظيم اختبارات تجريبية مجانية لرفع جاهزية الطلاب للامتحانات النهائية', 'دعم الاستقرار النفسي والأكاديمي للطلاب في ظل الظروف الاستثنائية']::text[], ARRAY['Provide equipped and suitable study halls for final academic revision', 'Deliver comprehensive revision sessions with qualified teachers across curriculum subjects', 'Conduct free mock examinations to enhance student exam readiness', 'Support academic and psychological stability for students under challenging conditions']::text[],
  NULL, TRUE, 2023, 12, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792289777250', 'school-bag-assistance-project', 'education'::project_sector, 'completed'::project_status,
  'مشروع الحقيبة المدرسية', 'School Bag Assistance Project',
  'مبادرة تعليمية سنوية وفرت المستلزمات والأدوات المدرسية الأساسية لتلاميذ مرحلتي الأساس والثانوي من الأسر المتعففة لمساعدتهم على مواصلة تعليمهم وتخفيف الأعباء المعيشية عن أولياء الأمور والحد من التسرب المدرسي في ولاية القضارف.', 'An annual educational initiative providing essential school bags and learning supplies to primary and secondary students from vulnerable families across Gedaref State to sustain enrollment, curb dropout rates, and ease household financial burdens.',
  'ولاية القضارف', 'Gedaref State',
  '2018 – 2023', '2018–2023',
  'جمعية أيادي بيضاء الخيرية', 'White Hands Charity Association',
  'طلاب وتلاميذ الأسر المتعففة والأشد حاجة', 'Vulnerable and in-need primary and secondary school students',
  ARRAY['دعم استمرارية تعليم الأطفال في مرحلتي الأساس والثانوي', 'تخفيف العبء المالي المترتب على المستلزمات المدرسية عن كاهل الأسر المتعففة', 'الحد من ظاهرة التسرب المدرسي في ولاية القضارف']::text[], ARRAY['Support educational continuity for primary and secondary students', 'Reduce financial burdens on low-income families regarding school supplies', 'Help curb student dropout rates across Gedaref State']::text[],
  NULL, FALSE, 2023, 13, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.projects (
  id, slug, sector, status,
  title_ar, title_en,
  summary_ar, summary_en,
  location_ar, location_en,
  timeline_ar, timeline_en,
  partner_ar, partner_en,
  target_ar, target_en,
  objectives_ar, objectives_en,
  cover_image_url, featured, year_sort, sort_order, is_published
) VALUES (
  'projects-1792292320862', 'womens-micro-enterprise-livelihood-empowerment', 'empowerment'::project_sector, 'completed'::project_status,
  'مشروع التمكين الاقتصادي والمشاريع الإنتاجية للمرأة المعيلة', 'Women''s Micro-Enterprise & Livelihood Empowerment Project',
  'مبادرة تمكين اقتصادي هدفت إلى تعزيز سبل كسب العيش للأسر المتعففة والأرامل والنساء المعيلات في ولاية القضارف، عبر توفير التمويل التأسيسي ومستلزمات الإنتاج لإطلاق مشاريع صغيرة مدرة للدخل في إعداد وتجهيز الأغذية والمأكولات الشعبية بما يعزز الاعتماد على الذات.', 'An economic empowerment initiative designed to strengthen sustainable livelihoods for widows, female heads of households, and vulnerable families across Gedaref State through startup financing and productive assets for home-based traditional food micro-enterprises.',
  'ولاية القضارف', 'Gedaref State',
  '2022', '2022',
  'جمعية أيادي بيضاء الخيرية', 'White Hands Charity Association',
  'النساء المعيلات للأسر والأرامل والنساء الأشد هشاشة في ولاية القضارف', 'Female-headed households, widows, and vulnerable women in Gedaref State',
  ARRAY['تمكين النساء المعيلات اقتصادياً عبر تأسيس مشاريع إنتاجية صغيرة مدرة للدخل', 'توفير مستلزمات الإنتاج والدعم التأسيسي لتصنيع وبيع المنتجات الغذائية والمأكولات الشعبية', 'تعزيز الاعتماد على الذات وتحقيق الاستقرار المالي للأسر المتعففة', 'الحد من الفقر وتخفيف الضغوط المعيشية عن النساء في المجتمعات الهشة']::text[], ARRAY['Empower female breadwinners economically through viable, home-based micro-enterprises', 'Provide productive startup tools and materials for local food preparation and sales', 'Foster economic self-reliance and household financial stability for low-income families', 'Alleviate socioeconomic vulnerability and reduce poverty among marginalized women']::text[],
  NULL, TRUE, 2022, 14, TRUE
)
ON CONFLICT (slug) DO NOTHING;

-- 3. NEWS & DISPATCHES (3 Official Press Statements)
INSERT INTO public.news (
  id, slug, date,
  category_ar, category_en,
  title_ar, title_en,
  excerpt_ar, excerpt_en,
  body_ar, body_en,
  cover_image_url, is_published
) VALUES (
  'news-1792177431444', 'official-digital-portal-launch', '2026-10-16'::date,
  'بيان رسمي موثق', 'Verified Press Dispatch',
  'جمعية أيادي بيضاء تطلق بوابتها الرقمية الرسمية لتعزيز الشفافية والتواصل المجتمعي', 'White Hands Charity Association Launches Official Digital Portal to Strengthen Transparency and Community Engagement',
  'أعلنت جمعية أيادي بيضاء الخيرية عن الإطلاق الرسمي لموقعها الإلكتروني الجديد، في خطوة تهدف إلى تعزيز الشفافية المؤسسية وتسهيل الوصول إلى برامجها الإنسانية والتنموية.', 'White Hands Charity Association has officially launched its new digital portal, marking a significant step toward reinforcing institutional transparency and facilitating public access to its humanitarian and development programs.',
  'أعلنت جمعية أيادي بيضاء الخيرية عن الإطلاق الرسمي لموقعها الإلكتروني الجديد، في خطوة تهدف إلى تعزيز الشفافية المؤسسية وتسهيل الوصول إلى برامجها الإنسانية والتنموية.

تتيح المنصة الرقمية للجمهور والشركاء والجهات المانحة متابعة أحدث المشاريع الميدانية، والاطلاع على تقارير الأداء الدوري وقصص الأثر المباشر في المجتمع. كما يوفّر الموقع قنوات ميسّرة للراغبين في التطوع ودعم المبادرات القائمة، مما يعزز تكامل الجهود لإيصال المساعدات للفئات الأشد حاجة بكل وضوح وموثوقية.', 'White Hands Charity Association has officially launched its new digital portal, marking an important milestone toward reinforcing operational transparency and improving access to its humanitarian and development initiatives.

The digital platform enables partners, donors, and the public to review ongoing field projects, periodic impact reports, and verified updates directly from the ground. It also introduces clear pathways for community members to volunteer and contribute to active programs, ensuring coordinated efforts to support vulnerable populations effectively.',
  NULL, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.news (
  id, slug, date,
  category_ar, category_en,
  title_ar, title_en,
  excerpt_ar, excerpt_en,
  body_ar, body_en,
  cover_image_url, is_published
) VALUES (
  'news-1792177612067', 'world-teachers-day-free-focus-volunteers', '2026-10-16'::date,
  'بيان رسمي موثق', 'Verified Press Dispatch',
  'في اليوم العالمي للمعلم: جمعية أيادي بيضاء تحتفي بصنّاع الأمل وتكرّم متطوعي "برنامج التركيز المجاني"', 'On World Teachers’ Day: White Hands Charity Association Honors Educators and Applauds "Free Focus Program" Volunteers',
  'احتفت جمعية أيادي بيضاء الخيرية بمناسبة اليوم العالمي للمعلم، موجّهة تحية تقدير وإجلال للكوادر التعليمية التي تواصل أداء رسالتها السامية رغم كافة التحديات والظروف الاستثنائية.', 'Commemorating World Teachers’ Day, White Hands Charity Association expressed deep gratitude to educators carrying out their vital mission amidst exceptional circumstances.',
  'احتفت جمعية أيادي بيضاء الخيرية بمناسبة اليوم العالمي للمعلم، موجّهة تحية تقدير وإجلال للكوادر التعليمية التي تواصل أداء رسالتها السامية رغم كافة التحديات والظروف الاستثنائية.

وخصّت الجمعية بالشكر والثناء نخبة المعلمين المتطوعين الذين قادوا "برنامج التركيز المجاني"، مقدمين حصصاً دراسية مكثفة ودعماً أكاديمياً ونفسياً للطلاب لتعويض الفاقد التعليمي وتأهيلهم لاجتياز الامتحانات بثقة. وأكدت إدارة الجمعية أن هذا الجهد التطوعي المخلص يجسّد أسمى معاني التكافل المجتمعي وأثبت أن استمرار التعليم هو خط الدفاع الأول عن مستقبل الأجيال.', 'Commemorating World Teachers’ Day, White Hands Charity Association expressed its deep gratitude to educators carrying out their vital mission amidst challenging circumstances.

The organization paid special tribute to the volunteer teachers of the "Free Focus Program," who provided vital academic support and intensive review sessions to help students overcome learning disruptions. White Hands Charity Association commended their dedication, noting that volunteer-led educational initiatives serve as a primary foundation for community resilience and youth empowerment.',
  NULL, TRUE
)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.news (
  id, slug, date,
  category_ar, category_en,
  title_ar, title_en,
  excerpt_ar, excerpt_en,
  body_ar, body_en,
  cover_image_url, is_published
) VALUES (
  'news-1792177725253', 'pink-october-early-detection-campaign', '2026-10-05'::date,
  'بيان رسمي موثق', 'Verified Press Dispatch',
  'بالتزامن مع أكتوبر الوردي: جمعية أيادي بيضاء تطلق حملة رقمية للتوعية بأهمية الكشف المبكر', 'Pink October: White Hands Charity Association Launches Online Campaign to Promote Early Breast Cancer Detection',
  'أطلقت جمعية أيادي بيضاء الخيرية عبر منصاتها الرقمية حملتها التوعوية السنوية لسرطان الثدي تحت شعار "أكتوبر الوردي"، لرفع الوعي الصحي الوقائي وتشجيع ثقافة الفحص المبكر.', 'In observance of Breast Cancer Awareness Month, White Hands Charity Association has rolled out its annual online campaign under "Pink October," promoting preventive healthcare knowledge and early screening.',
  'أطلقت جمعية أيادي بيضاء الخيرية عبر منصاتها الرقمية حملتها التوعوية السنوية لسرطان الثدي تحت شعار "أكتوبر الوردي"، لرفع الوعي الصحي الوقائي وتشجيع ثقافة الفحص المبكر.

تتضمن الحملة نشر إرشادات طبية مبسطة، وتوضيح خطوات الفحص الذاتي الدوري، وتفنيد الشائعات الشائعة حول المرض، إلى جانب إبراز أهمية الفحص السريري الذي يسهم في رفع نسب الشفاء إلى أكثر من 95%. ودعت الجمعية كافة أفراد المجتمع لمشاركة المحتوى التوعوي والمساهمة في تعزيز الوعي الصحي للحفاظ على صحة وسلامة المرأة والأسرة.', 'In observance of Breast Cancer Awareness Month, White Hands Charity Association has rolled out its annual online campaign under "Pink October," aiming to spread preventive healthcare knowledge and advocate for regular screening.

The initiative features clear instructional content on periodic self-examinations, dispels prevalent misconceptions, and underscores clinical data showing that early detection rates increase survival to over 95%. White Hands Charity Association encourages community members to share these awareness resources to safeguard women''s health and promote proactive wellness practices.',
  NULL, TRUE
)
ON CONFLICT (slug) DO NOTHING;

-- 4. PARTNERS (6 Verified Partners & State Coordination)
INSERT INTO public.partners (
  id, name_ar, name_en,
  type_ar, type_en,
  scope_ar, scope_en,
  desc_ar, desc_en,
  year, logo_url, is_government, sort_order
) VALUES (
  'partners-1792184176061', 'منظمة ريس (REAS)', 'REAS Organization',
  'شريك دولي إنساني', 'International Humanitarian Partner',
  'مشروع الاستجابة السريعة لحالات الطوارئ (الوجبات، مياه الشرب، وحقائب الكرامة على الطريق القومي)', 'Rapid Response Project for Emergencies (meals, drinking water, and Dignity Kits along the national highway)',
  'شريك استراتيجي في تنفيذ مشروع الاستجابة السريعة لحالات الطوارئ، وتقديم الدعم الإغاثي والغذائي وتوزيع حقائب الكرامة للنازحين في مراكز الإيواء وعلى امتداد الطريق القومي.', 'Strategic partner in executing the Rapid Response Project for Emergencies, delivering emergency food relief, clean drinking water, and Dignity Kits to displaced populations in shelters and along transit routes.',
  '2024', NULL, FALSE, 1
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.partners (
  id, name_ar, name_en,
  type_ar, type_en,
  scope_ar, scope_en,
  desc_ar, desc_en,
  year, logo_url, is_government, sort_order
) VALUES (
  'partners-1792184533028', 'مبادرة الواحد يورو بفرنسا', 'One Euro Initiative France',
  'مبادرة مجتمعية وإنسانية', 'Humanitarian Community Initiative',
  'برنامج الإطعام وتوفير مياه الشرب بمراكز النزوح (المرحلة الثانية)', 'Emergency Meals & Water Distribution in Displacement Shelters (Phase II)',
  'شراكة إنسانية في تمويل وتنفيذ حملات الإطعام وتوفير مياه الشرب النظيفة ومشاريع السقيا للنازحين المتأثرين بالنزاع في ولاية القضارف.', 'Humanitarian partner supporting and funding food aid and clean water distribution campaigns for conflict-affected displaced persons in Gedaref State.',
  '2024', NULL, FALSE, 2
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.partners (
  id, name_ar, name_en,
  type_ar, type_en,
  scope_ar, scope_en,
  desc_ar, desc_en,
  year, logo_url, is_government, sort_order
) VALUES (
  'partners-1792184446077', 'منظمة أصدقاء السلام والتنمية', 'Friends of Peace and Development Organization',
  'منظمة تنموية وإنسانية', 'Humanitarian & Development NGO',
  'برنامج الإطعام الطارئ بمراكز النزوح (المرحلة الأولى)', 'Emergency Meal Distribution in Displacement Shelters (Phase I)',
  'شراكة ميدانية في تسيير برامج الإطعام العاجل وتوزيع الوجبات الغذائية الجاهزة لدعم الأسر والنازحين في مراكز الإيواء المتعددة بولاية القضارف.', 'Field partner in coordinating emergency meal distribution programs to support displaced and vulnerable families across shelter centers in Gedaref State.',
  '2023', NULL, FALSE, 3
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.partners (
  id, name_ar, name_en,
  type_ar, type_en,
  scope_ar, scope_en,
  desc_ar, desc_en,
  year, logo_url, is_government, sort_order
) VALUES (
  'partners-1792184607388', 'تنسيقية المبادرات الشبابية', 'Youth Initiatives Coordination',
  'تحالف مجتمعي وشبابي', 'Community & Youth Coalition',
  'المشروع الغذائي لمتضرري الحرب بمركز إيواء المعهد الديني بالقضارف', 'Food Assistance Project for Conflict-Affected Families at the Religious Institute Shelter',
  'تنسيق ميداني مشترك في تنفيذ المشروعات الغذائية وإسناد مراكز الإيواء، لا سيما دعم المتضررين من الحرب في مركز المعهد الديني بالقضارف.', 'Joint field coordination for emergency food relief and shelter support, particularly assisting conflict-affected families at the Religious Institute Center in Gedaref.',
  '2024', NULL, FALSE, 4
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.partners (
  id, name_ar, name_en,
  type_ar, type_en,
  scope_ar, scope_en,
  desc_ar, desc_en,
  year, logo_url, is_government, sort_order
) VALUES (
  'partners-1792184687628', 'جمعية تكاتف الخيرية', 'Takatuf Charity Association',
  'منظمة مجتمع مدني خيرية', 'Local Civil Society Organization',
  'إسناد وجبات الإطعام وبرامج السقيا الطارئة للأسر الوافدة والنازحين', 'Joint emergency cooked meals and water distribution for newly arriving displaced families',
  'تعاون محلي مشترك في إسناد وتوفير وجبات الإطعام وبرامج السقيا الطارئة للأسر الوافدة والنازحين إلى ولاية القضارف.', 'Local collaborative partner in providing emergency cooked meals and water distribution to incoming displaced families arriving in Gedaref State.',
  '2024', NULL, FALSE, 5
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.partners (
  id, name_ar, name_en,
  type_ar, type_en,
  scope_ar, scope_en,
  desc_ar, desc_en,
  year, logo_url, is_government, sort_order
) VALUES (
  'partners-gedaref-state-government', 'حكومة ولاية القضارف', 'Gedaref State Government',
  'تنسيق حكومي ورسمي', 'Official State Coordination',
  'المشاركة والمناصرة الرسمية لوالي الولاية وأعضاء الحكومة في فعالية أكتوبر الوردي للتوعية الصحية والتنسيق الميداني الرسمي', 'Official participation and advocacy by the Governor and state cabinet in the Pink October health awareness event and ongoing field coordination',
  'تنسيق رسمي مباشر مع الجهات الحكومية بولاية القضارف ومفوضية العون الإنساني، بما في ذلك المشاركة الرسمية لوالي الولاية وأعضاء الحكومة في دعم برامج التوعية الصحية لصحة المرأة.', 'Direct official coordination with Gedaref State authorities and the Humanitarian Aid Commission, highlighted by the Governor and cabinet''s participation in women''s health advocacy.',
  '2023', NULL, TRUE, 6
)
ON CONFLICT (id) DO NOTHING;

-- 5. CONTACT CHANNELS (6 Official Channels)
INSERT INTO public.channels (
  id, kind, label_ar, label_en, text_ar, text_en, value, href, is_external, sort_order
) VALUES (
  'channels-1792244819986', 'phone',
  'الخط الساخن للاستفسارات العامة', 'Official Inquiries Helpline',
  'متاح خلال ساعات الدوام الرسمي للتواصل والشراكات', 'Available during official working hours for inquiries and partnerships',
  '+249 126 797 775', 'tel:+249126797775', FALSE, 1
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.channels (
  id, kind, label_ar, label_en, text_ar, text_en, value, href, is_external, sort_order
) VALUES (
  'channels-1792244642202', 'whatsapp',
  'منصة التواصل الميداني المباشر (واتساب)', 'Direct Field & Community WhatsApp Desk',
  'متاح لاستقبال الاستفسارات المجتمعية وتأكيد إشعارات التحويل البنكي', 'Open for rapid community inquiries and confirming bank transfer receipts',
  '+249 993 376 090', 'https://wa.me/249993376090', TRUE, 2
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.channels (
  id, kind, label_ar, label_en, text_ar, text_en, value, href, is_external, sort_order
) VALUES (
  'channels-1792243877644', 'email',
  'أمانة المراسلات العامة والتواصل المؤسسي', 'Official Secretariat & General Inquiries',
  'الرد خلال 24 إلى 48 ساعة عمل رسمية', 'Inquiries handled within 24–48 business hours',
  'whitehandsassociation1@gmail.com', 'mailto:whitehandsassociation1@gmail.com', FALSE, 3
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.channels (
  id, kind, label_ar, label_en, text_ar, text_en, value, href, is_external, sort_order
) VALUES (
  'channels-1792244354291', 'hours',
  'أوقات الدوام الرسمي والاستقبال الميداني', 'Official Working & Reception Hours',
  'ولاية القضارف — توقيت جمهورية السودان', 'Gedaref State — Sudan Local Time',
  'الأحد – الخميس | 8:30 صباحاً – 3:30 عصراً', NULL, FALSE, 4
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.channels (
  id, kind, label_ar, label_en, text_ar, text_en, value, href, is_external, sort_order
) VALUES (
  'channels-1792244889962', 'facebook',
  'الصفحة الرسمية على فيسبوك', 'Official Facebook Page',
  'التغطية الميدانية والنشرات الدورية وأخبار المشاريع', 'Field coverage, periodic dispatches, and project updates',
  'facebook.com/MuzamilALhaj55', 'https://www.facebook.com/MuzamilALhaj55', TRUE, 5
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.channels (
  id, kind, label_ar, label_en, text_ar, text_en, value, href, is_external, sort_order
) VALUES (
  'channels-1792245181025', 'linkedin',
  'شبكة الشراكات والتطوير المؤسسي (لينكدإن)', 'Institutional Partnerships & Governance (LinkedIn)',
  'تقارير الشفافية، إعلانات البرامج، وبناء التحالفات الإنسانية', 'Annual reporting, organizational updates, and institutional networking',
  'linkedin.com/company/white-hands-charity', 'https://www.linkedin.com/company/white-hands-charity/', TRUE, 6
)
ON CONFLICT (id) DO NOTHING;

-- 6. BANK ACCOUNTS (3 Verified Sudanese Bank Accounts)
INSERT INTO public.banks (
  id, bank_ar, bank_en, badge_ar, badge_en,
  holder_ar, holder_en, account, iban, swift,
  type_ar, type_en, note_ar, note_en, sort_order
) VALUES (
  'banks-1792245516673', 'بنك الخرطوم — تطبيق بنكك', 'Bank of Khartoum (Bankak)',
  'بنكك', 'Bankak',
  'جمعية أيادي بيضاء الخيرية', 'White Hands Charity Association',
  '2264709', '', '',
  'حساب مؤسسي محلي', 'Institutional Local Account',
  'يُرجى إرسال إشعار التحويل عبر واتساب الجمعية لتأكيد استلام التبرع وتوجيهه للمشروع المستهدف.', 'Please share the transaction receipt via our official WhatsApp to confirm and allocate your contribution.', 1
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.banks (
  id, bank_ar, bank_en, badge_ar, badge_en,
  holder_ar, holder_en, account, iban, swift,
  type_ar, type_en, note_ar, note_en, sort_order
) VALUES (
  'banks-1792246008448', 'بنك فيصل الإسلامي السوداني — فوري', 'Faisal Islamic Bank (Fawry)',
  'فوري', 'Fawry',
  'أحمد عمر حمد علي الأزرق', 'AHMED OMER HMED ALIELAZRAG',
  '51563269', '', '',
  'حساب مصرفي محلي', 'Local Bank Account',
  'يُرجى إرسال إشعار التحويل عبر واتساب الجمعية لتأكيد استلام التبرع وتوجيهه للمشروع المستهدف.', 'Please share the transaction receipt via our official WhatsApp to confirm and allocate your contribution.', 2
)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.banks (
  id, bank_ar, bank_en, badge_ar, badge_en,
  holder_ar, holder_en, account, iban, swift,
  type_ar, type_en, note_ar, note_en, sort_order
) VALUES (
  'banks-1792246190192', 'بنك أمدرمان الوطني — أوكاش', 'Omdurman National Bank (O-Cash)',
  'أوكاش', 'O-Cash',
  'أحمد عمر حمد علي الأزرق', 'AHMED OMER HMED ALIELAZRAG',
  '867789', '', '',
  'حساب مصرفي محلي', 'Local Bank Account',
  'يُرجى إرسال إشعار التحويل عبر واتساب الجمعية لتأكيد استلام التبرع وتوجيهه للمشروع المستهدف.', 'Please share the transaction receipt via our official WhatsApp to confirm and allocate your contribution.', 3
)
ON CONFLICT (id) DO NOTHING;

-- 7. GALLERY (1 Initial Verified Field Photo)
INSERT INTO public.gallery (
  id, sector, title_ar, title_en, caption_ar, caption_en,
  location_ar, location_en, year, image_url, sort_order
) VALUES (
  'gallery-hero-abayou', 'relief',
  'التحضير لفعالية الدعم النفسي واليوم الترفيهي الميداني', 'Preparing a Community Recreation & Psychosocial Support Activity',
  'متطوع من جمعية أيادي بيضاء الخيرية يجهّز موقع الفعالية الترفيهية للأطفال ضمن التزام الجمعية بالتوثيق المسؤول الذي يصون كرامة المستفيدين.', 'A White Hands Charity Association volunteer preparing the children''s activity space, documented in line with our beneficiary dignity and safeguarding policy.',
  'ولاية القضارف', 'Gedaref State',
  '2026', '/media/hero.jpg', 1
)
ON CONFLICT (id) DO NOTHING;
