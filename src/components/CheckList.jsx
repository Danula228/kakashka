import React from "react";
import { Button, Popconfirm, Table } from "antd";
import { getChecks, saveChecks } from "../services/storage";

function CheckList({ checks, onEdit, onDelete }) {
  console.log(checks);
  const columns = [
    {
      title: "Название",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Сумма",
      dataIndex: "amount",
      key: "amount",
      render: (amount, record) => `${amount} ${record.currency}`,
    },
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Категория",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Действия",
      key: "actions",
      render: (_, record) => (
        <span>
          <Button type="link" onClick={() => onEdit(record)} />
          <Popconfirm
            title="Вы уверены, что хотите удалить эту запись?"
            onConfirm={() => {
              const newChecks = getChecks().filter(
                (item) => item.id !== record.id
              );
              saveChecks(newChecks);
              onDelete(newChecks);
            }}
            okText="Да"
            cancelText="Нет"
          >
            <Button type="link" danger>
              Удалить
            </Button>
          </Popconfirm>
        </span>
      ),
    },
  ];
  return (
    <Table
      dataSource={checks?.map((item) => ({ ...item, key: item.id }))}
      columns={columns}
      pagination={{ pageSize: 5 }}
      locale={{ emptyText: "Чеки не добавлены" }}
    />
  );
}

export default CheckList;
