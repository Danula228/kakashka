import React from "react";
import { Button, DatePicker, Form, Input } from "antd";

function ExpenseFilter(onFilter) {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    const filters = {
      from: values.dateRange?.[0]?.format("YYYY-MM-DD") || "",
      to: values.dateRange?.[1]?.format("YYYY-MM-DD") || "",
      search: values.search || "",
    };
    onFilter(filters);
  };

  const resetFilters = () => {
    form.resetFields();
    onFilter({ from: "", to: "", search: "" });
  };

  return (
    <Form form={form} layout="inline" onFinish={handleFinish}>
      <Form.Item name="dateRange" label={"Период"}>
        <DatePicker.RangePicker format="YYYY-MM-DD" />
      </Form.Item>
      <Form.Item name="search" label="Поиск">
        <Input placeholder="Название расхода" allowClear />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="sumbit" style={{ marginRight: 8 }}>
          Применить
        </Button>
        <Button onClick={resetFilters}>Сбросить</Button>
      </Form.Item>
    </Form>
  );
}

export default ExpenseFilter;
