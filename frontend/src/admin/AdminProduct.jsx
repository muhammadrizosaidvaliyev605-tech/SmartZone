// import React, { useEffect, useState } from "react";
// import {
//   Button,
//   Form,
//   Input,
//   Modal,
//   Table,
//   Popconfirm,
//   message,
//   Tooltip,
// } from "antd";
// import { EditOutlined, DeleteOutlined, EyeOutlined } from "@ant-design/icons";
// import { useCookies } from "react-cookie";
// import { axiosInstanse } from "../api/axios";
// import Chart from "./Chart";
// import { Select } from "antd";

// export default function AdminProduct() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isViewModalOpen, setIsViewModalOpen] = useState(false);
//   const [data, setData] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [viewData, setViewData] = useState(null);
//   const [form] = Form.useForm();
//   const [cookies] = useCookies(["token"]);

//   /* ---------------- GET PRODUCTS ---------------- */
//   const getProducts = async () => {
//     try {
//       const res = await axiosInstanse.get("/product", {
//         headers: { Authorization: `Bearer ${cookies.token}` },
//       });
  
//       const products = Array.isArray(res.data)
//         ? res.data
//         : res.data.products || res.data.product || [];
  
//       setData(products);
//     } catch (err) {
//       console.log(err);
//       message.error("Failed to fetch products");
//     }
//   };

//   useEffect(() => {
//     getProducts();
//   }, []);

//   /* ---------------- MODAL ---------------- */
//   const showModal = () => {
//     setEditId(null);
//     form.resetFields();
//     setIsModalOpen(true);
//   };

//   const handleCancel = () => {
//     setIsModalOpen(false);
//   };

//   /* ---------------- VIEW MODAL ---------------- */
//   const showViewModal = (record) => {
//     setViewData(record);
//     setIsViewModalOpen(true);
//   };

//   const handleViewCancel = () => {
//     setIsViewModalOpen(false);
//     setViewData(null);
//   };

//   /* ---------------- ADD / EDIT ---------------- */
//   const onFinish = async (values) => {
//     try {
//       // 🔹 Majburiy fieldlarni tekshirish
//       if (!values.img_url || !values.type || !values.title || !values.desc || !values.price) {
//         return message.error("Barcha maydonlarni to‘ldiring!");
//       }
  
//       values.price = Number(values.price);
  
//       if (editId) {
//         await axiosInstanse.put(`/product/${editId}`, values, {
//           headers: { Authorization: `Bearer ${cookies.token}` },
//         });
//         message.success("Product updated");
//       } else {
//         await axiosInstanse.post(`/product`, values, {
//           headers: { Authorization: `Bearer ${cookies.token}` },
//           });
//         message.success("Product added");
//       }
  
//       setIsModalOpen(false);
//       form.resetFields();
//       getProducts();
  
//     } catch (err) {
//       console.log(err);
//       message.error(err.response?.data?.message || "Operation failed");
//     }
//   };
  
  

//   /* ---------------- DELETE ---------------- */
//   const deleteProduct = async (id) => {
//     try {
//       await axiosInstanse.delete(`/product/${id}`, {
//         headers: { Authorization: `Bearer ${cookies.token}` },
//       });
//       message.success("Product deleted");
//       getProducts();
//     } catch (err) {
//       console.log(err);
//       message.error("Failed to delete product");
//     }
//   };

//   /* ---------------- EDIT ---------------- */
//   const editProduct = (record) => {
//     setEditId(record._id);
//     form.setFieldsValue({
//       title: record.title,
//       desc: record.desc,
//       price: record.price,
//       img: record.img_url,
//     });
//     setIsModalOpen(true);
//   };

//   /* ---------------- TABLE ---------------- */
//   const columns = [
//     { title: "№", render: (_, __, index) => index + 1 },
//     { title: "Title", dataIndex: "title" },
//     { title: "Description", dataIndex: "desc" },
//     { title: "Price", dataIndex: "price" },
//     {
//       title: "Action",
//       render: (_, record) => (
//         <div style={{ display: "flex", gap: 8 }}>
//           <Tooltip title="View">
//             <Button
//               shape="circle"
//               icon={<EyeOutlined />}
//               onClick={() => showViewModal(record)}
//             />
//           </Tooltip>
//           <Tooltip title="Edit">
//             <Button
//               type="primary"
//               shape="circle"
//               icon={<EditOutlined />}
//               onClick={() => editProduct(record)}
//             />
//           </Tooltip>
//           <Tooltip title="Delete">
//             <Popconfirm
//               title="Delete this product?"
//               onConfirm={() => deleteProduct(record._id)}
//             >
//               <Button
//                 type="primary"
//                 danger
//                 shape="circle"
//                 icon={<DeleteOutlined />}
//               />
//             </Popconfirm>
//           </Tooltip>
//         </div>
//       ),
//     },
//   ];

//   return (
//     <>
//       <Button type="primary" onClick={showModal} style={{ marginBottom: 16 }}>
//         Add Product
//       </Button>

//       <Table
//         columns={columns}
//         dataSource={data}
//         rowKey="_id"
//         locale={{ emptyText: "No products yet" }}
//       />

//       {/* Add / Edit Modal */}
//       <Modal
//         title={editId ? "Edit Product" : "Add Product"}
//         open={isModalOpen}
//         onCancel={handleCancel}
//         footer={false}
//       >
//         <Form form={form} layout="vertical" onFinish={onFinish}>
//           <Form.Item
//             label="Title"
//             name="title"
//             rules={[{ required: true, message: "Title required" }]}
//           >
//             <Input />
//           </Form.Item>

//           <Form.Item
//             label="Description"
//             name="desc"
//             rules={[{ required: true, message: "Description required" }]}
//           >
//             <Input />
//           </Form.Item>

//           <Form.Item
//             label="Price"
//             name="price"
//             rules={[{ required: true, message: "Price required" }]}
//           >
//             <Input
//               type="number"
//               placeholder="Enter price"
//               onChange={(e) =>
//                 form.setFieldsValue({ price: Number(e.target.value) })
//               }
//             />
//           </Form.Item>

//           <Form.Item
//             label="Image URL"
//             name="img_url"
//             rules={[{ required: true, message: "Image URL required" }]}
//           >
//             <Input placeholder="Enter image URL" />
//           </Form.Item>
//           <Form.Item
//             label="Type"
//             name="type"
//             rules={[{ required: true, message: "Type required" }]}
//           >
//             <Select placeholder="Select product type">
//               <Select.Option value="tv">Televizor</Select.Option>
//               <Select.Option value="phone">Planshetlar</Select.Option>
//               <Select.Option value="laptop">Laptop</Select.Option>
//             </Select>
//           </Form.Item>

//           <Button type="primary" htmlType="submit" block>
//             {editId ? "Update" : "Create"}
//           </Button>
//         </Form>
//       </Modal>

//       {/* View Modal */}
//       <Modal
//         title="Product Details"
//         open={isViewModalOpen}
//         onCancel={handleViewCancel}
//         footer={null}
//       >
//         {viewData ? (
//           <div>
//             <p>
//               <strong>Title:</strong> {viewData.title}
//             </p>
//             <p>
//               <strong>Description:</strong> {viewData.desc}
//             </p>
//             <p>
//               <strong>Price:</strong> ${viewData.price}
//             </p>
//             {viewData.img_url && (
//               <img
//                 src={viewData.img_url}
//                 alt={viewData.title}
//                 style={{ width: "100%", marginTop: 10 }}
//               />
//             )}
//           </div>
//         ) : (
//           <p>No data available</p>
//         )}
//       </Modal>
//       <Chart />
//     </>
//   );
// }


import React, { useEffect, useState } from "react";
import {
  Button,
  Form,
  Input,
  Modal,
  Table,
  Popconfirm,
  message,
  Tooltip,
  Select,
  ConfigProvider,
  theme,
} from "antd";
import { EditOutlined, DeleteOutlined, EyeOutlined } from "@ant-design/icons";
import { useCookies } from "react-cookie";
import { axiosInstanse } from "../api/axios";
import Chart from "./Chart";

export default function AdminProduct() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [viewData, setViewData] = useState(null);
  const [form] = Form.useForm();
  const [cookies] = useCookies(["token"]);

  const isDark = document.documentElement.classList.contains("dark");

  const getProducts = async () => {
    try {
      const res = await axiosInstanse.get("/product", {
        headers: { Authorization: `Bearer ${cookies.token}` },
      });

      const products = Array.isArray(res.data)
        ? res.data
        : res.data.products || res.data.product || [];

      setData(products);
    } catch (err) {
      message.error("Failed to fetch products");
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const showModal = () => {
    setEditId(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleCancel = () => setIsModalOpen(false);

  const showViewModal = (record) => {
    setViewData(record);
    setIsViewModalOpen(true);
  };

  const handleViewCancel = () => {
    setIsViewModalOpen(false);
    setViewData(null);
  };

  const onFinish = async (values) => {
    try {
      values.price = Number(values.price);

      if (editId) {
        await axiosInstanse.put(`/product/${editId}`, values, {
          headers: { Authorization: `Bearer ${cookies.token}` },
        });
        message.success("Product updated");
      } else {
        await axiosInstanse.post(`/product`, values, {
          headers: { Authorization: `Bearer ${cookies.token}` },
        });
        message.success("Product added");
      }

      setIsModalOpen(false);
      form.resetFields();
      getProducts();
    } catch (err) {
      message.error("Operation failed");
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axiosInstanse.delete(`/product/${id}`, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      });
      message.success("Product deleted");
      getProducts();
    } catch (err) {
      message.error("Failed to delete product");
    }
  };

  const editProduct = (record) => {
    setEditId(record._id);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const columns = [
    { title: "№", render: (_, __, index) => index + 1 },
    { title: "Title", dataIndex: "title" },
    { title: "Description", dataIndex: "desc" },
    { title: "Price", dataIndex: "price" },
    {
      title: "Action",
      render: (_, record) => (
        <div style={{ display: "flex", gap: 8 }}>
          <Tooltip title="View">
            <Button
              shape="circle"
              icon={<EyeOutlined />}
              onClick={() => showViewModal(record)}
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button
              type="primary"
              shape="circle"
              icon={<EditOutlined />}
              onClick={() => editProduct(record)}
            />
          </Tooltip>
          <Tooltip title="Delete">
            <Popconfirm
              title="Delete this product?"
              onConfirm={() => deleteProduct(record._id)}
            >
              <Button
                type="primary"
                danger
                shape="circle"
                icon={<DeleteOutlined />}
              />
            </Popconfirm>
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <div className="bg-white dark:bg-gray-900 text-black dark:text-white p-6 rounded-lg transition-colors duration-300">

        <Button type="primary" onClick={showModal} style={{ marginBottom: 16 }}>
          Add Product
        </Button>

        <Table
          columns={columns}
          dataSource={data}
          rowKey="_id"
          locale={{ emptyText: "No products yet" }}
        />

        {/* Add/Edit Modal */}
        <Modal
          title={editId ? "Edit Product" : "Add Product"}
          open={isModalOpen}
          onCancel={handleCancel}
          footer={false}
        >
          <Form form={form} layout="vertical" onFinish={onFinish}>
            <Form.Item label="Title" name="title" rules={[{ required: true }]}>
              <Input />
            </Form.Item>

            <Form.Item label="Description" name="desc" rules={[{ required: true }]}>
              <Input />
            </Form.Item>

            <Form.Item label="Price" name="price" rules={[{ required: true }]}>
              <Input type="number" />
            </Form.Item>

            <Form.Item label="Image URL" name="img_url" rules={[{ required: true }]}>
              <Input />
            </Form.Item>

            <Form.Item label="Type" name="type" rules={[{ required: true }]}>
              <Select>
                <Select.Option value="tv">Televizor</Select.Option>
                <Select.Option value="phone">Phone</Select.Option>
                <Select.Option value="laptop">Laptop</Select.Option>
              </Select>
            </Form.Item>

            <Button type="primary" htmlType="submit" block>
              {editId ? "Update" : "Create"}
            </Button>
          </Form>
        </Modal>

        {/* View Modal */}
        <Modal
          title="Product Details"
          open={isViewModalOpen}
          onCancel={handleViewCancel}
          footer={null}
        >
          {viewData && (
            <div>
              <p><strong>Title:</strong> {viewData.title}</p>
              <p><strong>Description:</strong> {viewData.desc}</p>
              <p><strong>Price:</strong> ${viewData.price}</p>
              {viewData.img_url && (
                <img
                  src={viewData.img_url}
                  alt={viewData.title}
                  style={{ width: "100%", marginTop: 10 }}
                />
              )}
            </div>
          )}
        </Modal>

        <Chart />
      </div>
    </ConfigProvider>
  );
}