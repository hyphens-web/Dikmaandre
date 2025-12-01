import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    // Criar tabelas
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('admin_master', 'admin_cadastro')),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS collaborators (
        id SERIAL PRIMARY KEY,
        full_name TEXT NOT NULL,
        department TEXT NOT NULL,
        position TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        created_by INTEGER NOT NULL REFERENCES users(id)
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS logs (
        id SERIAL PRIMARY KEY,
        action TEXT NOT NULL,
        collaborator_id INTEGER REFERENCES collaborators(id),
        user_id INTEGER NOT NULL REFERENCES users(id),
        details TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Verificar se já existe admin
    const existingAdmin = await sql`SELECT id FROM users WHERE email = 'admin@sistema.com'`;
    
    if (existingAdmin.rows.length === 0) {
      // Criar admin master padrão
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await sql`
        INSERT INTO users (name, email, password, role) 
        VALUES ('Admin Master', 'admin@sistema.com', ${hashedPassword}, 'admin_master')
      `;
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Database initialized successfully' 
    });
  } catch (error: any) {
    console.error('Init DB error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}
