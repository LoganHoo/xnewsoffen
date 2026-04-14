import mysql from 'mysql2/promise';
import logger from './logger';

interface Newsletter {
  id?: number;
  name: string;
  email: string;
  topics: string[];
  subscribed_at: Date;
  status?: 'active' | 'unsubscribed';
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'xoffen_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
});

export async function createNewsletter(data: Omit<Newsletter, 'id'>): Promise<Newsletter> {
  const connection = await pool.getConnection();
  try {
    const topicsJson = JSON.stringify(data.topics);
    const [result] = await connection.query(
      'INSERT INTO newsletters (name, email, topics, subscribed_at, status) VALUES (?, ?, ?, ?, ?)',
      [data.name, data.email, topicsJson, data.subscribed_at || new Date(), 'active']
    );
    connection.release();
    return {
      id: (result as mysql.ResultSetHeader).insertId,
      ...data
    };
  } catch (error) {
    connection.release();
    throw error;
  }
}

export async function getNewsletterByEmail(email: string): Promise<Newsletter | null> {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query<mysql.RowDataPacket[]>(
      'SELECT * FROM newsletters WHERE email = ? AND status = ? ORDER BY subscribed_at DESC LIMIT 1',
      [email, 'active']
    );
    connection.release();
    return rows.length > 0 ? (rows[0] as Newsletter) : null;
  } catch (error) {
    connection.release();
    throw error;
  }
}

export async function getAllNewsletters(limit: number = 100): Promise<Newsletter[]> {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query<mysql.RowDataPacket[]>(
      'SELECT * FROM newsletters WHERE status = ? ORDER BY subscribed_at DESC LIMIT ?',
      ['active', limit]
    );
    connection.release();
    return rows as Newsletter[];
  } catch (error) {
    connection.release();
    throw error;
  }
}

export async function unsubscribeNewsletter(email: string): Promise<boolean> {
  const connection = await pool.getConnection();
  try {
    const [result] = await connection.query<mysql.ResultSetHeader>(
      'UPDATE newsletters SET status = ? WHERE email = ?',
      ['unsubscribed', email]
    );
    connection.release();
    return result.affectedRows > 0;
  } catch (error) {
    connection.release();
    throw error;
  }
}

export async function testConnection(): Promise<boolean> {
  try {
    const connection = await pool.getConnection();
    connection.release();
    return true;
  } catch (error) {
    logger.error('Database', 'Connection error', error);
    return false;
  }
}
