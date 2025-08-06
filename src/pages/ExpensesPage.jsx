import React from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseFilter from "../components/ExpenseFilter";
import CheckList from "../components/CheckList";
import { getChecks } from "../services/storage";
import { Card } from "antd";

function ExpensesPage() {
  const [checks, setChecks] = React.useState([]);
  const [filteredChecks, setFilteredChecks] = React.useState([]);
  const [editData, setEditData] = React.useState(null);

  React.useEffect(() => {
    setChecks(getChecks());
    setFilteredChecks(getChecks());
    console.log("отф.данные ", filteredChecks);
  }, []);

  const handleFilter = (filters) => {
    const filtered = checks.filter((check) => {
      const inDataRange =
        (!filters.from || check.date >= filters.from) &&
        (!filters.to || check.date <= filters.to);
      const matchesSearch = check.title
        .toLowerCase()
        .includes(filters.search.toLowerCase());
      return inDataRange && matchesSearch;
    });
    setFilteredChecks(filtered);
  };

  return (
    <>
      {/* Карточка с формой добавления/редактирования */}
      <Card
        title={editData ? "Редактировать запись" : "Добавить расход"}
        variant="borderless"
      >
        <ExpenseForm // создаем компонент ExpenseForm для создания чеков
          onAdd={(newChecks) => {
            // Обновляем оба списка чеков при добавлении/изменении
            setChecks(newChecks);
            setFilteredChecks(newChecks);
          }}
          initialData={editData}
          resetEdit={() => setEditData(null)}
        />
      </Card>

      <Card title="Фильтрация" variant="borderless" style={{ marginTop: 16 }}>
        <ExpenseFilter onFilter={handleFilter} />
      </Card>

      <Card
        title="История расходов"
        variant="borderless"
        style={{ marginTop: 16 }}
      >
        <CheckList
          checks={filteredChecks} // Передаем отфильтрованные чеки
          onEdit={setEditData} // Колбэк для редактирования
          onDelete={(newChecks) => {
            // Обновляем оба списка при удалении
            setChecks(newChecks);
            setFilteredChecks(newChecks);
          }}
        />
      </Card>
    </>
  );
}

export default ExpensesPage;
