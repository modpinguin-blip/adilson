-- Insert initial therapy types
INSERT INTO public.therapies (title, description, detailed_description, duration_minutes, price, is_active) VALUES
('Reiki', 'Terapia energética japonesa que promove relaxamento e bem-estar', 'O Reiki é uma técnica japonesa de cura energética que utiliza a imposição das mãos para canalizar energia universal. Esta prática milenar ajuda a equilibrar os chakras, reduzir o estresse e promover a cura natural do corpo e da mente.', 60, 80.00, true),
('Terapia Holística', 'Abordagem integrativa para o bem-estar físico, mental e espiritual', 'A terapia holística considera o ser humano em sua totalidade, trabalhando aspectos físicos, emocionais, mentais e espirituais. Utiliza diversas técnicas complementares para promover o equilíbrio e a harmonia interior.', 90, 120.00, true),
('Aromaterapia', 'Uso terapêutico de óleos essenciais para promover saúde e bem-estar', 'A aromaterapia utiliza óleos essenciais puros extraídos de plantas para estimular o sistema olfativo e promover benefícios terapêuticos. Cada óleo possui propriedades específicas que podem ajudar no relaxamento, concentração e equilíbrio emocional.', 45, 60.00, true),
('Cristaloterapia', 'Terapia com cristais e pedras preciosas para harmonização energética', 'A cristaloterapia utiliza as propriedades energéticas dos cristais e pedras preciosas para promover o equilíbrio dos chakras e a harmonização do campo energético. Cada cristal possui uma vibração específica que pode auxiliar em diferentes aspectos da vida.', 75, 90.00, true);

-- Insert initial pages
INSERT INTO public.pages (slug, title, content, meta_description, is_published) VALUES
('sobre', 'Sobre Mim', 'Sou uma terapeuta dedicada ao bem-estar e crescimento pessoal, com mais de 10 anos de experiência em terapias alternativas. Minha jornada começou com a busca pelo meu próprio equilíbrio e hoje tenho o privilégio de ajudar outras pessoas a encontrarem o seu caminho para a harmonia interior.', 'Conheça minha trajetória e abordagem terapêutica', true),
('contato', 'Entre em Contato', 'Estou aqui para ajudá-lo em sua jornada de autoconhecimento e bem-estar. Entre em contato para agendar uma consulta ou esclarecer suas dúvidas sobre as terapias oferecidas.', 'Entre em contato para agendar sua sessão de terapia', true);

-- Insert sample testimonials
INSERT INTO public.testimonials (client_name, content, therapy_type, rating, is_published) VALUES
('Maria Silva', 'O Reiki me trouxe uma paz interior que eu não sentia há anos. Recomendo muito!', 'Reiki', 5, true),
('João Santos', 'A terapia holística me ajudou a encontrar equilíbrio em todos os aspectos da minha vida.', 'Terapia Holística', 5, true),
('Ana Costa', 'As sessões de aromaterapia são incríveis, saio sempre renovada e relaxada.', 'Aromaterapia', 4, true);
