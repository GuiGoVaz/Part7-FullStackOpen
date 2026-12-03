import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getBlogs, createBlog, updateBlog, deleteBlog } from "../requests";

export const useBlogs = () => {
  const queryClient = useQueryClient();

  const result = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
    refetchOnWindowFocus: false,
  });

  const newBlogMutation = useMutation({
    mutationFn: createBlog,
    onSuccess: (newBlog) => {
      const blogs = queryClient.getQueryData(["blogs"]);
      queryClient.setQueryData(["blogs"], blogs.concat(newBlog));
    },
  });

  const updateBlogMutation = useMutation({
    //function for 'like +1'

    mutationFn: updateBlog,
    onSuccess: (updatedBlog) => {
      queryClient.setQueryData(["blogs"], (prevBlogs) => {
        if (!prevBlogs) return undefined;

        return prevBlogs.map((blog) =>
          blog.id === updatedBlog.id ? updatedBlog : blog,
        );
      });
    },
  });

  const deleteBlogMutation = useMutation({
    mutationFn: deleteBlog,
    onSuccess: (_data, deletedId) => {
      queryClient.setQueryData(["blogs"], (prevBlogs) => {
        if (!prevBlogs) return undefined;

        return prevBlogs.filter((blog) => blog.id !== deletedId);
      });
    },
  });

  return {
    blogs: result.data,
    isPending: result.isPending,
    addBlog: (blogObject, options) =>
      newBlogMutation.mutate(blogObject, options),
    updateBlog: (blogObject, options) =>
      updateBlogMutation.mutate(blogObject, options),
    deleteBlog: (id, options) => deleteBlogMutation.mutateAsync(id, options),
  };
};
