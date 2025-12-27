// components/ui/Table/TableLoading.tsx

type Props = {
    colSpan: number;
  };
  
  export function TableLoading({ colSpan }: Props) {
    return (
      <tr>
        <td
          colSpan={colSpan}
          className="px-4 py-6 text-center text-sm text-slate-500"
        >
          Carregando...
        </td>
      </tr>
    );
  }
  