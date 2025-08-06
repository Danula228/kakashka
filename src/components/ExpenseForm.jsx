import React from "react";
import { getChecks, saveChecks } from "../services/storage";
import { Button, DatePicker, Form, InputNumber, Select, Input } from "antd";
import moment from "moment";

function ExpenseForm({ onAdd, initialData, resetEdit }) {
  const [form] = Form.useForm();
  const isEdit = !!initialData;

  React.useEffect(() => {
    console.log("Изменение");
    if (initialData) {
      form.setFieldsValue({
        ...initialData,
        date: initialData.date ? moment(initialData.date) : null,
      });
    }
  }, [initialData, form]);

  const handleSubmit = (values) => {
    const formattedValues = {
      ...values,
      date: values.date.format("YYYY-MM-DD"),
      id: initialData?.id || Date.now().toString(),
    };

    const currentChecks = getChecks();
    let updatedChecks;

    if (isEdit) {
      updatedChecks = [...currentChecks];
      const index = updatedChecks.findIndex(
        (item) => item.id === initialData.id
      );
      if (index !== -1) {
        updatedChecks[index] = formattedValues;
      } else {
        updatedChecks = [
          ...currentChecks,
          {
            ...formattedValues,
            id: Date.now().toString(),
          },
        ];
      }
    }
    saveChecks(updatedChecks);
    onAdd(updatedChecks);
    form.resetFields();
    if (isEdit && resetEdit) resetEdit();
    console.log(currentChecks);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={{
        title: "",
        amount: 0,
        currency: "₽",
        category: "Продукты",
      }}
    >
      <Form.Item
        label="Название"
        name="title"
        rules={[{ required: true, message: "Введите название" }]}
      >
        <Input placeholder="Например: кинотеатр Cinema5" />
      </Form.Item>

      <Form.Item
        label="Сумма"
        name="amount"
        rules={[{ required: true, message: "Введите сумму" }]}
      >
        <InputNumber min={0} step={0.01} style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item
        label="Дата"
        name="date"
        rules={[{ required: true, message: "Выберите дату" }]}
      >
        <DatePicker format="YYYY-MM-DD" style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item label="Валюта" name="currency">
        <Select>
          <Select.Option value="₽">₽ (рубли)</Select.Option>
          <Select.Option value="$">$ (доллары)</Select.Option>
          <Select.Option value="€">€ (евро)</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item label="Категория" name="category">
        <Select>
          <Select.Option value="Продукты">Продукты</Select.Option>
          <Select.Option value="Транспорт">Транспорт</Select.Option>
          <Select.Option value="Развлечения">Развлечения</Select.Option>
          <Select.Option value="Кварт.плата">Кварт.плата</Select.Option>
          <Select.Option value="Медицинские услуги">
            Медицинские услуги
          </Select.Option>
        </Select>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="sumbit">
          {isEdit ? "Сохранить" : "Добавить"}
        </Button>
        {isEdit && (
          <Button
            style={{ margin: 8 }}
            onClick={() => {
              form.resetFields();
              resetEdit();
            }}
          >
            Отмена
          </Button>
        )}
      </Form.Item>
    </Form>
  );
}

export default ExpenseForm;
