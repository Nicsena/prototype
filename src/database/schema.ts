import {sqliteTable, text, integer, index } from "drizzle-orm/sqlite-core";

// npm run db:generate
// npm run db:migrate
// npm run db:push

export const settings = sqliteTable("settings", {
    id: integer().primaryKey({ autoIncrement: true }).unique(),
    key: text({ length: 255 }).notNull().unique(),
    value: text({ length: 255 })
}
// , (table) => {
//     index('key_idx').on(table.key)
// }
);


// This is for .local/db-test.ts (to be removed soon)
export const test = sqliteTable("test", {
    message: text().primaryKey(),
}
)

