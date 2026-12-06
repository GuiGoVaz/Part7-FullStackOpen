import { useState, useEffect } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import commentService from "../services/comment";

const Comments = ({ id }) => {
  const [comment, setComment] = useState("");
  const [commentList, setCommentList] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const comments = await commentService.getComments(id);
      setCommentList(comments);
    }
    fetchData();
  }, []);

  const handleComment = async (event) => {
    event.preventDefault();
    try {
      const comments = await commentService.sendComment(
        { content: comment },
        id,
      );
      setCommentList(comments);
      setComment("");
    } catch (e) {
      console.log("error commenting", e);
    }
  };

  return (
    <Box sx={{ pt: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1.5 }}>
        comentários
      </Typography>
      <Box
        component="form"
        onSubmit={handleComment}
        sx={{
          display: "flex",
          alignItems: "stretch",
          gap: 1.5,
        }}
      >
        <TextField
          size="small"
          label="adicione um comentário"
          value={comment}
          onChange={({ target }) => setComment(target.value)}
        />
        <Button type="submit" variant="contained" sx={{ whiteSpace: "nowrap" }}>
          ADICIONAR COMENTÁRIO
        </Button>
      </Box>
      {commentList.length > 0 && (
        <ul>
          {commentList.map((c) => {
            return <li key={c.id}>{c.content}</li>;
          })}
        </ul>
      )}
    </Box>
  );
};

export default Comments;
