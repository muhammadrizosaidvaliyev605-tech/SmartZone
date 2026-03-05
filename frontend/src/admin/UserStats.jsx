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
// import { BarChart, Bar, XAxis, YAxis, Tooltip as ReTooltip, CartesianGrid, ResponsiveContainer } from "recharts";
// import { axiosInstanse } from "../api/axios";
// import { useCookies } from "react-cookie";

// const UserStats = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isViewModalOpen, setIsViewModalOpen] = useState(false);
//   const [users, setUsers] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [viewData, setViewData] = useState(null);
//   const [form] = Form.useForm();
//   const [cookies] = useCookies(["token"]);
//   const [loading, setLoading] = useState(false);

//   // ---------------- GET USERS ----------------
//   const getUsers = async () => {
//     setLoading(true);
//     try {
//       const res = await axiosInstanse.get("/users", {
//         headers: { Authorization: `Bearer ${cookies.token}` },
//       });
//       setUsers(res.data.users || []);
//     } catch (err) {
//       console.log(err);
//       message.error(err.response?.data?.message || "Failed to fetch users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getUsers();
//   }, []);

//   // ---------------- ADD / EDIT ----------------
//   const onFinish = async (values) => {
//     try {
//       if (editId) {
//         await axiosInstanse.put(`/users/${editId}`, values, {
//           headers: { Authorization: `Bearer ${cookies.token}` },
//         });
//         message.success("User updated");
//       } else {
//         await axiosInstanse.post("/users", values, {
//           headers: { Authorization: `Bearer ${cookies.token}` },
//         });
//         message.success("User added");
//       }
//       setIsModalOpen(false);
//       form.resetFields();
//       setEditId(null);
//       getUsers();
//     } catch (err) {
//       console.log(err);
//       message.error(err.response?.data?.message || "Operation failed");
//     }
//   };

//   // ---------------- DELETE ----------------
//   const deleteUser = async (id) => {
//     try {
//       await axiosInstanse.delete(`/users/${id}`, {
//         headers: { Authorization: `Bearer ${cookies.token}` },
//       });
//       message.success("User deleted");
//       getUsers();
//     } catch (err) {
//       console.log(err);
//       message.error(err.response?.data?.message || "Delete failed");
//     }
//   };

//   // ---------------- EDIT ----------------
//   const editUser = (record) => {
//     setEditId(record._id);
//     form.setFieldsValue({
//       name: record.name,
//       surname: record.surname,
//       email: record.email,
//       password: "", // password har doim bo‘sh bo‘lsin
//     });
//     setIsModalOpen(true);
//   };

//   // ---------------- VIEW ----------------
//   const showViewModal = (record) => {
//     setViewData(record);
//     setIsViewModalOpen(true);
//   };

//   // ---------------- TABLE ----------------
//   const columns = [
//     { title: "№", render: (_, __, index) => index + 1 },
//     { title: "Name", dataIndex: "name" },
//     { title: "Surname", dataIndex: "surname" },
//     { title: "Email", dataIndex: "email" },
//     {
//       title: "Action",
//       render: (_, record) => (
//         <div style={{ display: "flex", gap: 8 }}>
//           <Tooltip title="View">
//             <Button shape="circle" icon={<EyeOutlined />} onClick={() => showViewModal(record)} />
//           </Tooltip>
//           <Tooltip title="Edit">
//             <Button type="primary" shape="circle" icon={<EditOutlined />} onClick={() => editUser(record)} />
//           </Tooltip>
//           <Tooltip title="Delete">
//             <Popconfirm title="Delete this user?" onConfirm={() => deleteUser(record._id)}>
//               <Button danger shape="circle" icon={<DeleteOutlined />} />
//             </Popconfirm>
//           </Tooltip>
//         </div>
//       ),
//     },
//   ];

//   // ---------------- USER COUNT FOR CHART ----------------
//   const data = [
//     { name: "Users", count: users.length },
//   ];

//   return (
//     <div className="dark:text-white">
//       <h2 className="text-xl font-bold mb-4">User Management</h2>

//       <Button type="primary" onClick={() => setIsModalOpen(true)}>
//         Add User
//       </Button>

//       <Table
//         columns={columns}
//         dataSource={users}
//         rowKey="_id"
//         loading={loading}
//         style={{ marginTop: 16 }}
//       />

//       {/* ADD / EDIT MODAL */}
//       <Modal
//         title={editId ? "Edit User" : "Add User"}
//         open={isModalOpen}
//         onCancel={() => {
//           setIsModalOpen(false);
//           form.resetFields();
//           setEditId(null);
//         }}
//         footer={null}
//       >
//         <Form layout="vertical" form={form} onFinish={onFinish}>
//           <Form.Item name="name" label="Name" rules={[{ required: true }]}>
//             <Input />
//           </Form.Item>

//           <Form.Item name="surname" label="Surname" rules={[{ required: true }]}>
//             <Input />
//           </Form.Item>

//           <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
//             <Input />
//           </Form.Item>

//           <Form.Item name="password" label="Password" rules={editId ? [] : [{ required: true }]}>
//             <Input.Password placeholder={editId ? "Leave blank to keep old password" : ""} />
//           </Form.Item>

//           <Button type="primary" htmlType="submit" block>
//             {editId ? "Update" : "Create"}
//           </Button>
//         </Form>
//       </Modal>

//       {/* VIEW MODAL */}
//       <Modal
//         title="User Details"
//         open={isViewModalOpen}
//         onCancel={() => setIsViewModalOpen(false)}
//         footer={null}
//       >
//         {viewData && (
//           <>
//             <p><b>Name:</b> {viewData.name}</p>
//             <p><b>Surname:</b> {viewData.surname}</p>
//             <p><b>Email:</b> {viewData.email}</p>
//           </>
//         )}
//       </Modal>

//       {/* USER STATISTICS */}
//       <div style={{ marginTop: 32 }}>
//         <h2 className="text-xl font-bold mb-4">Site Users Statistics</h2>
//         <ResponsiveContainer width="100%" height={300}>
//           <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" />
//             <YAxis allowDecimals={false} />
//             <ReTooltip />
//             <Bar dataKey="count" fill="#8884d8" />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// };

// export default UserStats;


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
  ConfigProvider,
  theme,
} from "antd";
import { EditOutlined, DeleteOutlined, EyeOutlined } from "@ant-design/icons";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as ReTooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { axiosInstanse } from "../api/axios";
import { useCookies } from "react-cookie";

const UserStats = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [viewData, setViewData] = useState(null);
  const [form] = Form.useForm();
  const [cookies] = useCookies(["token"]);
  const [loading, setLoading] = useState(false);

  const isDark = document.documentElement.classList.contains("dark");

  // ---------------- GET USERS ----------------
  const getUsers = async () => {
    setLoading(true);
    try {
      const res = await axiosInstanse.get("/users", {
        headers: { Authorization: `Bearer ${cookies.token}` },
      });
      setUsers(res.data.users || []);
    } catch (err) {
      message.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // ---------------- ADD / EDIT ----------------
  const onFinish = async (values) => {
    try {
      if (editId) {
        await axiosInstanse.put(`/users/${editId}`, values, {
          headers: { Authorization: `Bearer ${cookies.token}` },
        });
        message.success("User updated");
      } else {
        await axiosInstanse.post("/users", values, {
          headers: { Authorization: `Bearer ${cookies.token}` },
        });
        message.success("User added");
      }

      setIsModalOpen(false);
      form.resetFields();
      setEditId(null);
      getUsers();
    } catch (err) {
      message.error("Operation failed");
    }
  };

  const deleteUser = async (id) => {
    try {
      await axiosInstanse.delete(`/users/${id}`, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      });
      message.success("User deleted");
      getUsers();
    } catch (err) {
      message.error("Delete failed");
    }
  };

  const editUser = (record) => {
    setEditId(record._id);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const showViewModal = (record) => {
    setViewData(record);
    setIsViewModalOpen(true);
  };

  const columns = [
    { title: "№", render: (_, __, index) => index + 1 },
    { title: "Name", dataIndex: "name" },
    { title: "Surname", dataIndex: "surname" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Action",
      render: (_, record) => (
        <div style={{ display: "flex", gap: 8 }}>
          <Tooltip title="View">
            <Button shape="circle" icon={<EyeOutlined />} onClick={() => showViewModal(record)} />
          </Tooltip>
          <Tooltip title="Edit">
            <Button type="primary" shape="circle" icon={<EditOutlined />} onClick={() => editUser(record)} />
          </Tooltip>
          <Tooltip title="Delete">
            <Popconfirm title="Delete this user?" onConfirm={() => deleteUser(record._id)}>
              <Button danger shape="circle" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </div>
      ),
    },
  ];

  const chartData = [{ name: "Users", count: users.length }];

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <div className="bg-white dark:bg-gray-900 text-black dark:text-white p-6 rounded-lg transition-colors duration-300">

        <h2 className="text-xl font-bold mb-4">User Management</h2>

        <Button type="primary" onClick={() => setIsModalOpen(true)}>
          Add User
        </Button>

        <Table
          columns={columns}
          dataSource={users}
          rowKey="_id"
          loading={loading}
          style={{ marginTop: 16 }}
        />

        {/* ADD / EDIT MODAL */}
        <Modal
          title={editId ? "Edit User" : "Add User"}
          open={isModalOpen}
          onCancel={() => {
            setIsModalOpen(false);
            form.resetFields();
            setEditId(null);
          }}
          footer={null}
        >
          <Form layout="vertical" form={form} onFinish={onFinish}>
            <Form.Item name="name" label="Name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>

            <Form.Item name="surname" label="Surname" rules={[{ required: true }]}>
              <Input />
            </Form.Item>

            <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
              <Input />
            </Form.Item>

            <Form.Item name="password" label="Password" rules={editId ? [] : [{ required: true }]}>
              <Input.Password />
            </Form.Item>

            <Button type="primary" htmlType="submit" block>
              {editId ? "Update" : "Create"}
            </Button>
          </Form>
        </Modal>

        {/* VIEW MODAL */}
        <Modal
          title="User Details"
          open={isViewModalOpen}
          onCancel={() => setIsViewModalOpen(false)}
          footer={null}
        >
          {viewData && (
            <>
              <p><b>Name:</b> {viewData.name}</p>
              <p><b>Surname:</b> {viewData.surname}</p>
              <p><b>Email:</b> {viewData.email}</p>
            </>
          )}
        </Modal>

        {/* USER STATISTICS */}
        <div style={{ marginTop: 32 }}>
          <h2 className="text-xl font-bold mb-4">Site Users Statistics</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid stroke={isDark ? "#444" : "#ccc"} strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke={isDark ? "#fff" : "#000"} />
              <YAxis allowDecimals={false} stroke={isDark ? "#fff" : "#000"} />
              <ReTooltip
                contentStyle={{
                  backgroundColor: isDark ? "#1f2937" : "#fff",
                  border: "none",
                  color: isDark ? "#fff" : "#000",
                }}
              />
              <Bar dataKey="count" fill={isDark ? "#4f46e5" : "#8884d8"} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default UserStats;