import { useEffect, useState } from "react";
import { pingAPI, getAPI, postAPI, deleteAPI } from "./components/libs/api";
import Form from "./components/Form/Form";
import NoteList from "./components/NoteList/NoteList";
import Title from "./components/Title/Title";

const App = () => {
  const [note, setNote] = useState("");
  const [list, setList] = useState([]);
  const [status, setStatus] = useState("iddle");

  useEffect(() => {
    (async () => {
      const server = await pingAPI();
      if (server.status === 520) {
        setStatus("error");
        return;
      }

      setStatus("success");
      const data = await getAPI();
      setList(data);
    })();
  }, []);

  const handleChange = (textNote: string) => {
    setNote(textNote);
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
    textNote: string
  ) => {
    event.preventDefault();
    if (!textNote) {
      setNote("");
      return;
    }

    await postAPI(note);
    const data = await getAPI();
    setList(data);
    setNote("");
  };

  const onRefresh = async () => {
    const data = await getAPI();
    setList(data);
    setNote("");
  };

  const onRemove = async (id: number) => {
    await deleteAPI(id);
    const data = await getAPI();
    setList(data);
  };

  return (
    <>
      {status === "success" && (
        <>
          <Title onRefresh={onRefresh} />
          <NoteList list={list} onRemove={onRemove} />
          <Form note={note} onChange={handleChange} onSubmit={handleSubmit} />
        </>
      )}
    </>
  );
};

export default App;