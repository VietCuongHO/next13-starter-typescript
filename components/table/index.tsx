import { useRef, useState } from "react";
import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import ModalExample from "../modal";
import { deleteBlogById, getBlogById } from "@/services";
import { ACTION_MODE } from "@/constants/common";
import { toast } from "react-toastify";
import { useSWRConfig } from "swr";
import { API_ROUTES } from "@/constants/api";
interface IProps {
  blogs: IBlog[];
}

function TableExample(props: IProps) {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  let mode = useRef("");
  let currentBlogId = useRef(0);
  const { mutate } = useSWRConfig();

  const { blogs } = props;
  if (!blogs) return <>Loading...</>;

  const setViewBlogData = (response: Omit<IBlog, "id">) => {
    setTitle(response?.title);
    setAuthor(response?.author);
    setContent(response?.content);
  };

  const handleViewItem = async (e: any) => {
    mode.current = ACTION_MODE.VIEW;
    const blogId = e.target.value;
    const res = await getBlogById(blogId);
    setShowModal(true);
    setViewBlogData(res);
  };
  const handleEditItem = async (e: any) => {
    mode.current = ACTION_MODE.EDIT;

    const blogId = e.target.value;
    const res = await getBlogById(blogId);
    currentBlogId.current = blogId;

    setShowModal(true);
    setViewBlogData(res);
  };

  const handleDeleteItem = async (e: any) => {
    mode.current = ACTION_MODE.DELETE;

    const blogId = e.target.value;
    await deleteBlogById(blogId);
    mutate(API_ROUTES.BLOG);
    toast.success(`Xóa blog id = ${blogId} thành công`);
  };

  const mappingTableData = blogs?.map((blogItem: any) => {
    return (
      <tr key={blogItem?.id}>
        <td>{blogItem?.id}</td>
        <td>{blogItem?.title}</td>
        <td>{blogItem?.author}</td>
        <td>
          <Button
            variant="primary"
            className="mx-3"
            onClick={handleViewItem}
            value={blogItem?.id}
          >
            View
          </Button>
          <Button
            variant="warning"
            className="mx-3"
            onClick={handleEditItem}
            value={blogItem?.id}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            className="mx-3"
            onClick={handleDeleteItem}
            value={blogItem?.id}
          >
            Delete
          </Button>
        </td>
      </tr>
    );
  });

  const handleAddNew = () => {
    mode.current = ACTION_MODE.ADD;
    setShowModal(true);
  };

  return (
    <>
      <div
        className="mb-3"
        style={{ display: "flex", justifyContent: "space-between" }}
      >
        <h3>Table blogs</h3>
        <Button variant="second" onClick={handleAddNew}>
          Add new
        </Button>
      </div>
      <Table bordered hover size="sm">
        <thead>
          <tr>
            <th>No</th>
            <th>Title</th>
            <th>Author</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>{mappingTableData}</tbody>
      </Table>
      <ModalExample
        show={showModal}
        title={title}
        author={author}
        content={content}
        setShow={setShowModal}
        setTitle={setTitle}
        setAuthor={setAuthor}
        setContent={setContent}
        mode={mode.current}
        blogId={currentBlogId.current}
      />
    </>
  );
}

export default TableExample;
