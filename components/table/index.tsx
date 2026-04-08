import { useState } from "react";
import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import ModalExample from "../modal";
interface IProps {
  blogs: IBlog[];
}

function TableExample(props: IProps) {
  const [showModal, setShowModal] = useState(false);

  const { blogs } = props;
  if (!blogs) return <>Loading...</>;
  const mappingTableData = blogs?.map((blogItem: any) => {
    return (
      <tr key={blogItem?.id}>
        <td>{blogItem?.id}</td>
        <td>{blogItem?.title}</td>
        <td>{blogItem?.author}</td>
        <td>
          <Button variant="primary" className="mx-3">
            View
          </Button>
          <Button variant="warning" className="mx-3">
            Edit
          </Button>
          <Button variant="danger" className="mx-3">
            Delete
          </Button>
        </td>
      </tr>
    );
  });

  const handleAddNew = () => {
    setShowModal(true)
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
      <ModalExample show={showModal} setShow={setShowModal} />
    </>
  );
}

export default TableExample;
