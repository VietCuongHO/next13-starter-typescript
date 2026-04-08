import { API_ROUTES } from "@/constants/api";
import { addNewBlog } from "@/services";
import { Dispatch, SetStateAction, useMemo, useState } from "react";
import { Form } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { useSWRConfig } from "swr";

interface ModalProps {
  show: boolean;
  setShow: Dispatch<SetStateAction<boolean>>;
}

function ModalExample(props: ModalProps) {
  const { show, setShow } = props;
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const { mutate } = useSWRConfig();

  const handleResetForm = () => {
    setTitle("");
    setAuthor("");
    setContent("");
  };

  const handleClose = () => {
    setShow(false);
    handleResetForm();
  };

  const handleSaveChange = async () => {
    handleClose();
    const payload = {
      title,
      author,
      content,
    };
    const res = await addNewBlog(payload);
    if (res) mutate(API_ROUTES.BLOG);
  };

  const isDisableSaveBtn = useMemo(() => {
    return !title || !author || !content;
  }, [author, content, title]);

  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New a Blog</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="email"
                placeholder="name@example.com"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Author</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Content</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={handleSaveChange}
            disabled={isDisableSaveBtn}
          >
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default ModalExample;
