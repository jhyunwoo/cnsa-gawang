"use client";

import BackButton from "@/components/back-button";
import { prisma } from "@/lib/prisma";
import { loadingState } from "@/lib/recoil";
import useParticipant from "@/lib/use-participant";
import Link from "next/link";
import { useEffect, use } from "react";
import { useSetAtom } from "jotai";

export default function Participant(
  props: {
    params: Promise<{ participantId: string }>;
  }
) {
  const params = use(props.params);
  const setLoading = useSetAtom(loadingState);
  const { participant, participantLoading } = useParticipant(
    params.participantId
  );

  useEffect(() => {
    if (participantLoading) setLoading(true);
    else setLoading(false);
  }, [participantLoading, setLoading]);

  return (
    <div className="w-full min-h-screen flex flex-col p-4">
      <BackButton href="/admin/participants">참가자 관리</BackButton>
      <h1 className="font-bold text-xl">참가자 관리 - {participant?.name}</h1>
      <div className="mt-4 flex flex-col">
        <div>이름: {participant?.name}</div>
        <div>설명: {participant?.description}</div>
      </div>
      <Link
        href={`/admin/participants/${participant?.id}/edit`}
        className="w-full p-2 px-3 bg-sky-50 ring-2 ring-sky-500 text-sky-900 mt-4 hover:bg-sky-100 transition duration-150 font-semibold rounded-lg text-center hover:bg"
      >
        수정
      </Link>
    </div>
  );
}
