"use client";

import {
  ColumnDef,
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable
} from "@tanstack/react-table";
import { useMemo } from "react";

interface DataRow {
  id: string;
  survey: string;
  participantCode: string;
  submittedAt: string;
  answers: Record<string, unknown>;
}

export function DataTable({ rows }: { rows: DataRow[] }) {
  const columnHelper = createColumnHelper<DataRow>();
  const columns: ColumnDef<DataRow, any>[] = useMemo(
    () => [
      columnHelper.accessor("survey", {
        header: "Survey"
      }),
      columnHelper.accessor("participantCode", {
        header: "Participant code"
      }),
      columnHelper.accessor("submittedAt", {
        header: "Submitted",
        cell: (info) => new Date(info.getValue() as string).toLocaleString()
      }),
      columnHelper.display({
        id: "answers",
        header: "Answers (JSON)",
        cell: ({ row }) => (
          <pre className="max-h-32 overflow-auto rounded-xl bg-slate-100 p-3 text-xs text-slate-700">
            {JSON.stringify(row.original.answers, null, 2)}
          </pre>
        )
      })
    ],
    [columnHelper]
  );

  const table = useReactTable({ data: rows, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="px-4 py-3 text-left text-sm font-semibold text-slate-600">
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-slate-200">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3 text-sm text-slate-700">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 ? (
            <tr>
              <td className="px-4 py-10 text-center text-sm text-slate-500" colSpan={columns.length}>
                No responses yet.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
