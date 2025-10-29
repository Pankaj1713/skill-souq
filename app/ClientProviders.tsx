"use client";

import { Toaster } from "sonner";
import { Provider } from "react-redux";

import { store } from "@/store/store";
import Wrapper from "./Wrepper";
import SocketProvider from "@/components/common/SocketProvider";
import DirectionHandler from "@/components/common/DirectionHandler";
import { TranslationProvider } from "@/components/common/TranslationProvider";
import ErrorBoundary from "@/components/common/ErrorBoundary";

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <DirectionHandler />
      <Toaster position="top-center"/>
      <Provider store={store}>
        <TranslationProvider>
          <SocketProvider>
            <ErrorBoundary>
              <Wrapper>{children}</Wrapper>
            </ErrorBoundary>
          </SocketProvider>
        </TranslationProvider>
      </Provider>
    </>
  );
}
