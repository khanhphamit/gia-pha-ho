import { Button, Form, Input, Space } from "antd";
import { useForm } from "antd/es/form/Form";
import React, { useState } from "react";

export default function AntdTest({data}: {data: {name: string}}) {
    console.log("data------itme", data)
    const [form] = useForm()
    const [initData, setInitData] = useState({
        name: data.name
    })
    console.log("------initData", initData)
    const [test, setTest] = useState({name: "ok"})

    const onReset = () => {
        form.setFieldsValue({name: "name change" + Math.random()})
        // setTest({name: "ok change" + Math.random()})
    }

    return <Form form={form} initialValues={initData} onReset={onReset}>
        {Math.random()}
        <Form.Item label="name" name="name">
            <Input />

        </Form.Item>

        <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
          <Button htmlType="button" onClick={onReset}>
            Reset
          </Button>
        </Space>
      </Form.Item>
    </Form>
}