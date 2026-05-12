import * as React from "react";
const useCurrentPage = () => {
  const [currentPage, setCurrentPage] = React.useState<
    "onboarding" | "viewTodo" | "createTodo"
  >("onboarding");
  return { currentPage, setCurrentPage };
};
export default useCurrentPage;
