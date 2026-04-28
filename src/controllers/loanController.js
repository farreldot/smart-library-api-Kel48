import { LoanModel } from '../models/loanModel.js';

export const LoanController = {
  async createLoan(req, res) {
    try {
      const loan = await LoanModel.createLoan(req.body.book_id, req.body.member_id, req.body.due_date);
      res.status(201).json({ message: "Peminjaman dicatat!", data: loan });
    } catch (err) { res.status(400).json({ error: err.message }); }
  },
  async getTopBorrowers(req, res) {
    try {
      const data = await LoanModel.getTopBorrowers();
      res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
  }
};