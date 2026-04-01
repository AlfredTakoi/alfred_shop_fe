import { useState, useEffect } from "react"
import { Button, Col, Divider, Form, Input, Modal, Row, Select, Space, message } from 'antd';
import api from "../lib/api";
import { formatCurrency } from "../lib/formatCurrency";
import TextArea from "antd/es/input/TextArea";

export default function Product() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await api.get("/products");
      console.log(res.data.data)
      setProducts(res.data.data);
    } catch (error) {
      message.error("Failed to fetch Features")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [])

  return (
    <div className="container mx-auto py-5">
      <div className="flex justify-between">
        <h1 className="text-2xl font-semibold">Products</h1>

        <Button type="primary" onClick={showModal}>
          Add Product
        </Button>
      </div>
      <div className="relative overflow-x-scroll sm:overflow-auto flex flex-col w-full h-full text-gray-700 bg-white shadow-md rounded-xl bg-clip-border">
        <table className="w-full text-left table-auto min-w-max">
          <thead>
            <tr>
              <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                  No
                </p>
              </th>
              <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                  Name
                </p>
              </th>
              <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                  Category
                </p>
              </th>
              <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                  Stock
                </p>
              </th>
              <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                  Price
                </p>
              </th>
              <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">Action</p>
              </th>
            </tr>
          </thead>
          <tbody>
          {products.map((product, idx) => {
              return (
                <tr>
                  <td className="p-4 border-b border-blue-gray-50">
                    <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                      {idx+1}
                    </p>
                  </td>
                  <td className="p-4 border-b border-blue-gray-50">
                    <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                      {product.name}
                    </p>
                  </td>
                  <td className="p-4 border-b border-blue-gray-50">
                    <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                      {product.category}
                    </p>
                  </td>
                  <td className="p-4 border-b border-blue-gray-50">
                    <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                      {product.stock}
                    </p>
                  </td>
                  <td className="p-4 border-b border-blue-gray-50">
                    <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                      {formatCurrency(product.price)}
                    </p>
                  </td>
                  <td className="p-4 border-b border-blue-gray-50">
                  <button className="rounded-md bg-yellow-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-yellow-700 focus:shadow-none active:bg-yellow-700 hover:bg-yellow-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2" type="button">
                    Edit
                  </button>
                  <button className="rounded-md bg-red-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-red-700 focus:shadow-none active:bg-red-700 hover:bg-red-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2" type="button">
                    Edit
                  </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      
      <Modal
        title="Add Product"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form  layout="vertical" autoComplete="off">
          <Row gutter={16}>
            <Col xs={24} sm={12} lg={12}>
              <Form.Item
                label="Name"
                name="Name"
                rules={[
                  { required: true, message: "Please enter hero title" },
                  { min: 5, message: "Title must be at least 5 characters" },
                ]}
              >
                <Input
                  placeholder="e.g., Meja Bagus"
                  size="large"
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} lg={12}>
              <Form.Item
                label="Icon"
                name="icon"
                rules={[{ required: true, message: "Please select an icon" }]}
              >
                <Select
                  size="large"
                  placeholder="Pilih icon Feature"
                  optionLabelProp="label"
                  style={{ borderRadius: 8 }}
                >
                  <Select.Option value="baju" >Baju</Select.Option>
                  <Select.Option value="celana" >Celana</Select.Option>
                  <Select.Option value="lemari" >Lemari</Select.Option>
                  <Select.Option value="meja" >Meja</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                label="Description"
                name="description"
                rules={[
                  { required: true, message: "Please enter description" },
                  { min: 20, message: "Description must be at least 20 characters" },
                ]}
              >
                <TextArea
                  rows={4}
                  placeholder="Enter compelling description for this service section..."
                  style={{ borderRadius: 8 }}
                  maxLength={300}
                  showCount
                />
              </Form.Item>
            </Col>
          </Row>

          <Divider style={{ marginTop: 24, marginBottom: 20 }} />
        </Form>
      </Modal>
    </div>
  )
}