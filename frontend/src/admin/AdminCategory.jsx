import {
  Button,
  Form,
  Input,
  Modal,
  Table,
  Popconfirm,
  message,
  Tooltip,
} from "antd";
import { EditOutlined, DeleteOutlined, EyeOutlined } from "@ant-design/icons";
import React, { useEffect, useState } from "react";
import { axiosInstanse } from "../api/axios";
import { useCookies } from "react-cookie";

export default function AdminCategory() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [viewData, setViewData] = useState(null);
  const [form] = Form.useForm();
  const [cookies] = useCookies(["token"]);

  /* ---------------- GET categories ---------------- */
  const getCategories = async () => {
    try {
      const res = await axiosInstanse.get("/category", {
        headers: { Authorization: `Bearer ${cookies.token}` },
      });

      const categories = Array.isArray(res.data)
        ? res.data
        : res.data.categories || [];

      setData(categories);
    } catch (err) {
      console.log(err);
      message.error("Failed to fetch categories");
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  /* ---------------- MODAL ---------------- */
  const showModal = () => {
    setEditId(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  /* ---------------- VIEW MODAL ---------------- */
  const showViewModal = (record) => {
    setViewData(record);
    setIsViewModalOpen(true);
  };

  const handleViewCancel = () => {
    setIsViewModalOpen(false);
    setViewData(null);
  };

  /* ---------------- ADD / EDIT ---------------- */
  const onFinish = async (values) => {
    console.log("Yuborilayotgan values:", values);
    try {
      if (editId) {
        await axiosInstanse.put(`/category/${editId}`, values, {
          headers: { Authorization: `Bearer ${cookies.token}` },
        });
        message.success("Category updated");
      } else {
        await axiosInstanse.post("/category", values, {
          headers: { Authorization: `Bearer ${cookies.token}` },
        });
        message.success("Category added");
      }

      setIsModalOpen(false);
      form.resetFields();
      getCategories();
    } catch (err) {
      console.log(err);
      message.error(err.response?.data?.message || "Operation failed");
    }
  };

  /* ---------------- DELETE ---------------- */
  const deleteCategory = async (id) => {
    try {
      await axiosInstanse.delete(`/category/${id}`, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      });
      message.success("Category deleted");
      getCategories();
    } catch (err) {
      console.log(err);
      message.error("Failed to delete category");
    }
  };

  /* ---------------- EDIT ---------------- */
  const editCategory = (record) => {
    setEditId(record._id);
    form.setFieldsValue({
      title: record.title,
      desc: record.desc,
      img: record.img, // <-- image maydoni
    });
    setIsModalOpen(true);
  };

  /* ---------------- TABLE ---------------- */
  const columns = [
    { title: "№", render: (_, __, index) => index + 1 },
    { title: "Title", dataIndex: "title" },
    { title: "Description", dataIndex: "desc" },
    { title: "Action",
      render: (_, record) => (
        <div style={{ display: "flex", gap: 8 }}>
          {/* Ko‘z ikonka */}
          <Tooltip title="View">
            <Button
              type="default"
              shape="circle"
              icon={<EyeOutlined />}
              onClick={() => showViewModal(record)}
            />
          </Tooltip>

          {/* Edit ikonka */}
          <Tooltip title="Edit">
            <Button
              type="primary"
              shape="circle"
              icon={<EditOutlined />}
              onClick={() => editCategory(record)}
            />
          </Tooltip>

          {/* Delete ikonka */}
          <Tooltip title="Delete">
            <Popconfirm
              title="Delete this category?"
              onConfirm={() => deleteCategory(record._id)}
            >
              <Button type="primary" danger shape="circle" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <>
      <Button type="primary" onClick={showModal} style={{ marginBottom: 16 }}>
        Add Category
      </Button>

      <Table
        columns={columns}
        dataSource={data || []}
        rowKey="_id"
        locale={{ emptyText: "No categories yet" }}
      />

      {/* Add / Edit Modal */}
      <Modal
        title={editId ? "Edit Category" : "Add Category"}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={false}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Title"
            name="title"
            rules={[{ required: true, message: "Title required" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Description"
            name="desc"
            rules={[{ required: true, message: "Description required" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Image URL"
            name="img"
            rules={[{ required: true, message: "Image URL required" }]}
          >
            <Input placeholder="Enter image URL" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            {editId ? "Update" : "Create"}
          </Button>
        </Form>
      </Modal>

      {/* View Modal */}
      <Modal
        title="Category Details"
        open={isViewModalOpen}
        onCancel={handleViewCancel}
        footer={null}
      >
        {viewData ? (
          <div>
            <p><strong>Title:</strong> {viewData.title}</p>
            <p><strong>Description:</strong> {viewData.desc}</p>
            {viewData.img && (
              <img
                src={viewData.img}
                alt={viewData.title}
                style={{ width: "100%", marginTop: 10 }}
              />
            )}
          </div>
        ) : (
          <p>No data available</p>
        )}
      </Modal>
    </>
  );
}
