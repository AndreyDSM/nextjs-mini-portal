// components/ui/Table/Table.types.ts

import { ReactNode } from "react";

export type TableColumn<T> = {
  header: string;
  className?: string;
  render: (row: T) => ReactNode;
};

export type TableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
};
