-- Criar tabela para controle de usuários admin
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  is_super_admin BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  created_by UUID REFERENCES auth.users(id)
);

-- Habilitar RLS
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Política para admin
CREATE POLICY "Admin users are viewable by authenticated users" ON admin_users
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admin users are editable by super admin" ON admin_users
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE email = auth.jwt() ->> 'email' 
      AND is_super_admin = true 
      AND is_active = true
    )
  );

-- Inserir super admin
INSERT INTO admin_users (email, full_name, is_super_admin, is_active)
VALUES ('cpinguin@live.com', 'Super Administrador', true, true)
ON CONFLICT (email) DO UPDATE SET
  is_super_admin = true,
  is_active = true;
