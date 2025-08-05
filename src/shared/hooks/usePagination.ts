// package
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

// type
interface UsePaginationProps {
  totalPage: number;
  pageGroupSize?: number;
}

/**
 * @Desc 페이지네이션 hook
 */
const usePagination = ({
  totalPage,
  pageGroupSize = 5,
}: UsePaginationProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  const currentPageGroup = Math.floor((currentPage - 1) / pageGroupSize);
  const startPage = currentPageGroup * pageGroupSize + 1;
  const endPage = Math.min(startPage + pageGroupSize - 1, totalPage);

  const pageButton = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i
  );

  const goToPage = (page: number) => {
    setSearchParams({ page: String(page) });
  };

  useEffect(() => {
    const hasPageParam = searchParams.has("page");
    if (!hasPageParam) {
      setSearchParams({ page: "1" });
    }
  }, [setSearchParams]);

  return {
    currentPage,
    goToPage,
    pageButton,
    isFirstPage: currentPage === 1,
    isLastPage: currentPage === totalPage,
  };
};

export { usePagination };
