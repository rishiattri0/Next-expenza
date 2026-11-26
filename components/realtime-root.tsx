"use client";

import { createRealtimeClient } from "@neon/realtime/client";
// @neon/realtime-react ships without a "use client" directive, so it may only
// be imported from client modules.
import { RealtimeProvider } from "@neon/realtime-react";
import { useState } from "react";

/**
 * Creates the Realtime client once per page (in a state initializer) and shares
 * its connection with every subscribing child.
 */
export default function RealtimeRoot({
  url,
  children,
}: {
  url: string;
  children: React.ReactNode;
}) {
  const [client] = useState(() => createRealtimeClient({ url }));

  return <RealtimeProvider client={client}>{children}</RealtimeProvider>;
}
