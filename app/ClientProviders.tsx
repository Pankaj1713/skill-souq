"use client";

import { Toaster } from "sonner";
import { Provider } from "react-redux";

import { store } from "@/store/store";
import Wrapper from "./Wrepper";

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Toaster />
      <Provider store={store}>
        <Wrapper>{children}</Wrapper>
      </Provider>
    </>
  );
}
