// components/ui/Table/TableEmpty.tsx

type Props = {
    colSpan: number;
    message?: string;
  };
  
  export function TableEmpty({
    colSpan,
    message = "Nenhum registro encontrado",
  }: Props) {
    return (
      <tr>
        <td
          colSpan={colSpan}
          className="px-4 py-6 text-center text-sm text-slate-500"
        >
          {message}
        </td>
      </tr>
    );
  }
  