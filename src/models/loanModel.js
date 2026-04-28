import { pool } from '../config/db.js';

export const LoanModel = {
  async createLoan(book_id, member_id, due_date) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const bookCheck = await client.query('SELECT available_copies FROM books WHERE id = $1', [book_id]);
      if (bookCheck.rows[0].available_copies <= 0) throw new Error('Stok buku habis.');
      
      await client.query('UPDATE books SET available_copies = available_copies - 1 WHERE id = $1', [book_id]);
      const result = await client.query(
        'INSERT INTO loans (book_id, member_id, due_date) VALUES ($1, $2, $3) RETURNING *',
        [book_id, member_id, due_date]
      );
      await client.query('COMMIT');
      return result.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  },

  // Fitur Top 3 Peminjam
  async getTopBorrowers() {
    const query = `
      WITH MemberStats AS (
          SELECT member_id, COUNT(id) as total_loans, MAX(loan_date) as last_loan
          FROM loans GROUP BY member_id
      ),
      FavBook AS (
          SELECT l.member_id, b.title, ROW_NUMBER() OVER(PARTITION BY l.member_id ORDER BY COUNT(l.id) DESC) as rn
          FROM loans l JOIN books b ON l.book_id = b.id GROUP BY l.member_id, b.title
      )
      SELECT m.*, s.total_loans, s.last_loan, f.title as favorite_book
      FROM members m
      JOIN MemberStats s ON m.id = s.member_id
      LEFT JOIN FavBook f ON m.id = f.member_id AND f.rn = 1
      ORDER BY s.total_loans DESC LIMIT 3
    `;
    const result = await pool.query(query);
    return result.rows;
  }
};