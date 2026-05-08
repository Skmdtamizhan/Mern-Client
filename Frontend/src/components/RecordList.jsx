import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Record = (props) => (
  <tr className="border-b border-slate-200 bg-white transition hover:bg-slate-50 last:border-0">
    <td className="px-6 py-5 align-middle">
      {props.record.name}
    </td>
    <td className="px-6 py-5 align-middle">
      {props.record.position}
    </td>
    <td className="px-6 py-5 align-middle">
      {props.record.level}
    </td>
    <td className="px-6 py-5 align-middle">
      <div className="flex flex-wrap gap-2">
        <Link
          className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          to={`/edit/${props.record._id}`}
        >
          Edit
        </Link>
        <button
          className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 hover:text-red-700"
          type="button"
          onClick={() => {
            props.deleteRecord(props.record._id);
          }}
        >
          Delete
        </button>
      </div>
    </td>
  </tr>
);

export default function RecordList() {
  const [records, setRecords] = useState([]);

  // This method fetches the records from the database.
  useEffect(() => {
    async function getRecords() {
      const response = await fetch(`http://localhost:5050/record/`);
      if (!response.ok) {
        const message = `An error occurred: ${response.statusText}`;
        console.error(message);
        return;
      }
      const records = await response.json();
      setRecords(records);
    }
    getRecords();
    return;
  }, [records.length]);

  // This method will delete a record
  async function deleteRecord(id) {
    await fetch(`http://localhost:5050/record/${id}`, {
      method: "DELETE",
    });
    const newRecords = records.filter((el) => el._id !== id);
    setRecords(newRecords);
  }

  // This method will map out the records on the table
  function recordList() {
    return records.map((record) => {
      return (
        <Record
          record={record}
          deleteRecord={() => deleteRecord(record._id)}
          key={record._id}
        />
      );
    });
  }

  // This following section will display the table with the records of individuals.
  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Employee Records
        </h1>
      </div>

      <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="whitespace-nowrap px-6 py-4 text-left font-medium uppercase tracking-[0.15em]">
                  Name
                </th>
                <th className="whitespace-nowrap px-6 py-4 text-left font-medium uppercase tracking-[0.15em]">
                  Position
                </th>
                <th className="whitespace-nowrap px-6 py-4 text-left font-medium uppercase tracking-[0.15em]">
                  Level
                </th>
                <th className="whitespace-nowrap px-6 py-4 text-left font-medium uppercase tracking-[0.15em]">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {recordList()}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
