// domain/member.ts: the rule lives here and imports nothing
export class Member {
  constructor(readonly id: string, readonly tools: readonly string[]) {
    if (tools.length > 3) throw new Error("3 tools max per member");
  }
  borrow(tool: string): Member {
    return new Member(this.id, [...this.tools, tool]);
  }
}

// application/lend-tool.ts: imports the domain only and owns the port
import { Member } from "../domain/member";

export interface LoanBook {
  find(memberId: string): Promise<Member>;
  save(member: Member): Promise<void>;
}
export class LendTool {
  constructor(private readonly loans: LoanBook) {}

  async run(memberId: string, tool: string): Promise<void> {
    const member = await this.loans.find(memberId);
    await this.loans.save(member.borrow(tool));
  }
}

// infrastructure/sql-loan-book.ts: the outside points inward, never the reverse
import type { Pool } from "pg";
import type { LoanBook } from "../application/lend-tool";
import { Member } from "../domain/member";

export class SqlLoanBook implements LoanBook {
  constructor(private readonly db: Pool) {}

  async find(id: string): Promise<Member> {
    const { rows } = await this.db.query("SELECT tools FROM loans WHERE member_id = $1", [id]);
    return new Member(id, rows[0]?.tools ?? []);
  }
  async save({ id, tools }: Member): Promise<void> {
    await this.db.query("INSERT INTO loans (member_id, tools) VALUES ($1, $2) ON CONFLICT (member_id) DO UPDATE SET tools = $2", [id, tools]);
  }
}
