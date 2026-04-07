-- ==============================================
-- NAY ARTESANATOS - SETUP DO BANCO DE DADOS
-- Cole e execute no SQL Editor do Supabase
-- ==============================================

-- Tabela de produtos
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  category TEXT NOT NULL DEFAULT 'decorativos',
  image_url TEXT DEFAULT '',
  featured BOOLEAN DEFAULT false,
  customizable BOOLEAN DEFAULT false,
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- RLS: todos podem ler, somente service_role altera
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "products_read_all" ON products
  FOR SELECT USING (true);

CREATE POLICY "products_admin_all" ON products
  FOR ALL USING (auth.role() = 'service_role');

-- Permitir insert/update/delete para anon (admin usa anon key por simplicidade)
CREATE POLICY "products_anon_insert" ON products
  FOR INSERT WITH CHECK (true);

CREATE POLICY "products_anon_update" ON products
  FOR UPDATE USING (true);

CREATE POLICY "products_anon_delete" ON products
  FOR DELETE USING (true);

-- Storage: permitir upload publico no bucket product-images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('product-images', 'product-images', true, 5242880, ARRAY['image/jpeg','image/png','image/webp','image/svg+xml'])
ON CONFLICT (id) DO NOTHING;

-- Policies de storage
CREATE POLICY "product_images_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "product_images_upload" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "product_images_update" ON storage.objects
  FOR UPDATE USING (bucket_id = 'product-images');

CREATE POLICY "product_images_delete" ON storage.objects
  FOR DELETE USING (bucket_id = 'product-images');

-- Seed: inserir produtos iniciais
INSERT INTO products (name, description, price, category, featured, customizable, in_stock) VALUES
  ('Casinha de Fada no Pote', 'Pequeno cenario encantado dentro de um pote de vidro, com detalhes de cogumelos, musgo e uma casinha de fada iluminada.', 89.90, 'casinhas-magicas', true, true, true),
  ('Casinha de Duende Encantada', 'Cenario em miniatura com uma casinha de duende cercada por vegetacao magica, pedras e elementos naturais.', 129.90, 'casinhas-magicas', true, true, true),
  ('Fada da Floresta', 'Boneca de biscuit representando uma fada da floresta com asas delicadas e detalhes pintados a mao.', 65.00, 'bonecos-biscuit', true, true, true),
  ('Duende Guardiao', 'Pequeno duende guardiao feito em biscuit, com expressao unica e detalhes artesanais.', 55.00, 'bonecos-biscuit', false, true, true),
  ('Cinzeiro Cogumelo Mistico', 'Cinzeiro artesanal com design de cogumelo mistico. Une funcionalidade e arte.', 45.00, 'cinzeiros', true, false, true),
  ('Cinzeiro Tronco Encantado', 'Cinzeiro esculpido como um tronco de arvore magica, com detalhes de folhas e musgo.', 55.00, 'cinzeiros', false, false, true),
  ('Incensario Lua Crescente', 'Porta-incenso em formato de lua crescente com detalhes dourados.', 42.00, 'incensarios', true, false, true),
  ('Incensario Cascata Mistica', 'Incensario de cascata com tema mistico. A fumaca desce como uma cachoeira encantada.', 75.00, 'incensarios', false, false, true),
  ('Mini Altar Mistico', 'Peca decorativa para compor altares e espacos espirituais.', 98.00, 'decorativos', true, true, true),
  ('Cogumelo Decorativo Grande', 'Cogumelo decorativo em tamanho maior, ideal para estantes e mesas.', 68.00, 'decorativos', false, true, true),
  ('Peca Personalizada', 'Encomende uma peca exclusiva! Escolha o tema, cores e estilo.', 150.00, 'personalizados', true, true, true);
