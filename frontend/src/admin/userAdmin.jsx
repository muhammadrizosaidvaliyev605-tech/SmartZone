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

// export default function AdminUser() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isViewModalOpen, setIsViewModalOpen] = useState(false);
//   const [users, setUsers] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [viewData, setViewData] = useState(null);
//   const [form] = Form.useForm();
//   const [cookies] = useCookies(["token"]);

//   /* ---------------- GET USERS ---------------- */
//   const getUsers = async () => {
//     try {
//       const res = await axiosInstanse.get("/user", {
//         headers: { Authorization: `Bearer ${cookies.token}` },
//       });
//       setUsers(res.data.users || res.data || []);
//     } catch (err) {
//       console.log(err);
//       message.error("Failed to fetch users");
//     }
//   };

//   useEffect(() => {
//     getUsers();
//   }, []);

//   /* ---------------- ADD / EDIT ---------------- */
//   const onFinish = async (values) => {
//     try {
//       if (editId) {
//         await axiosInstanse.put(`/user/${editId}`, values, {
//           headers: { Authorization: `Bearer ${cookies.token}` },
//         });
//         message.success("User updated");
//       } else {
//         await axiosInstanse.post("/user", values, {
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

//   /* ---------------- DELETE ---------------- */
//   const deleteUser = async (id) => {
//     try {
//       await axiosInstanse.delete(`/user/${id}`, {
//         headers: { Authorization: `Bearer ${cookies.token}` },
//       });
//       message.success("User deleted");
//       getUsers();
//     } catch (err) {
//       console.log(err);
//       message.error("Delete failed");
//     }
//   };

//   /* ---------------- EDIT ---------------- */
//   const editUser = (record) => {
//     setEditId(record._id);
//     form.setFieldsValue({
//       name: record.name,
//       surname: record.surname,
//       email: record.email,
//       password: record.password,
//     });
//     setIsModalOpen(true);
//   };

//   /* ---------------- VIEW ---------------- */
//   const showViewModal = (record) => {
//     setViewData(record);
//     setIsViewModalOpen(true);
//   };

//   /* ---------------- TABLE ---------------- */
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
//               onClick={() => editUser(record)}
//             />
//           </Tooltip>
//           <Tooltip title="Delete">
//             <Popconfirm
//               title="Delete this user?"
//               onConfirm={() => deleteUser(record._id)}
//             >
//               <Button danger shape="circle" icon={<DeleteOutlined />} />
//             </Popconfirm>
//           </Tooltip>
//         </div>
//       ),
//     },
//   ];

//   return (
//     <>
//       <Button type="primary" onClick={() => setIsModalOpen(true)}>
//         Add User
//       </Button>

//       <Table
//         columns={columns}
//         dataSource={users}
//         rowKey="_id"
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

//           <Form.Item name="email" label="Email" rules={[{ required: true }]}>
//             <Input />
//           </Form.Item>

//           <Form.Item
//             name="password"
//             label="Password"
//             rules={[{ required: true }]}
//           >
//             <Input.Password />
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
//     </>
//   );
// }
