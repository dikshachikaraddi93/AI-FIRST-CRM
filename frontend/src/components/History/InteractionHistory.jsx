import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";

import SearchToolbar from "./SearchToolbar";
import HistoryTable from "./HistoryTable";

export default function InteractionHistory({ refresh }) {
  const [interactions, setInteractions] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const [editData, setEditData] = useState({
    hcp_name: "",
    interaction_type: "",
    summary: "",
    sentiment: "",
    follow_up: "",
  });

  const loadInteractions = async () => {
    try {
      const res = await api.get("/interactions/");
      setInteractions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadInteractions();
  }, [refresh]);

  const filteredInteractions = useMemo(() => {
    return interactions.filter((item) => {
      const matchesSearch = item.hcp_name
        ?.toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        item.interaction_type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [interactions, search, filter]);

  const startEdit = (item) => {
    setEditingId(item.id);

    setEditData({
      hcp_name: item.hcp_name,
      interaction_type: item.interaction_type,
      summary: item.summary,
      sentiment: item.sentiment || "",
      follow_up: item.follow_up || "",
    });
  };

  const saveEdit = async () => {
    try {
      await api.put(
        `/interactions/${editingId}`,
        editData
      );

      setEditingId(null);

      loadInteractions();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteInteraction = async (id) => {
    if (!window.confirm("Delete this interaction?"))
      return;

    try {
      await api.delete(`/interactions/${id}`);
      loadInteractions();
    } catch (err) {
      console.error(err);
    }
  };

  const exportCSV = () => {
    const headers = [
      "Doctor",
      "Type",
      "Summary",
      "Sentiment",
      "Follow Up",
    ];

    const rows = filteredInteractions.map((i) => [
      i.hcp_name,
      i.interaction_type,
      i.summary,
      i.sentiment,
      i.follow_up,
    ]);

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "interaction_history.csv";

    link.click();

    window.URL.revokeObjectURL(url);
  };

  return (
    <>
      <SearchToolbar
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        exportCSV={exportCSV}
      />

      <HistoryTable
        interactions={filteredInteractions}
        editingId={editingId}
        setEditingId={setEditingId}
        editData={editData}
        setEditData={setEditData}
        saveEdit={saveEdit}
        startEdit={startEdit}
        deleteInteraction={deleteInteraction}
      />
    </>
  );
}