/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Card, Image, Progress, Tag, Space, Typography, Flex } from "antd";
import { TraceResult } from "@/types/trace";
import { formatTime } from "@/lib/formatTime";
import { useRef, useState } from "react";

const { Paragraph, Text } = Typography;

interface Props {
  result: TraceResult;
}

export default function ResultCard({ result }: Props) {
  const similarity = (result.similarity * 100).toFixed(1);

  const anilistData =
    typeof result.anilist === "number"
      ? { id: result.anilist }
      : result.anilist

  const englishTitle = (anilistData as any).title?.english || "Unknown";
  const nativeTitle = (anilistData as any).title?.native || "Unknown";
  const [previewOpen, setPreviewOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const percent = parseFloat(similarity)

  const getColor = (p: number) => {
    if (p >= 90) return "#52c41a"
    if (p >= 75) return "#a0d911"
    if (p >= 60) return "#faad14"
    if (p >= 40) return "#fa541c"
    return "#cf1322"
  }
  
  return (
      <Card
          hoverable
          size="small"
          style={{ padding: 0, borderRadius: 15, overflow: "hidden", height: "100%" }}
          onClick={() => {
            if(!previewOpen) setPreviewOpen(true)
            else setPreviewOpen(false)}}
          cover={
            <center className="resultImg">
              <Image
                draggable={false}
                width="100%"
                height={200}
                alt={englishTitle}
                src={result.image}
                preview={{
                  open: previewOpen,
                  mask: { blur: true }, cover: ( <Space orientation="vertical" align="center" style={{ padding: 50, justifyContent: "center", alignItems: "center" }}>{englishTitle}</Space> ),
                  onOpenChange: (visible) => { setPreviewOpen(visible) },
                  imageRender: () => (<video ref={videoRef} width="60%" autoPlay src={result?.video + "?size=l"} style={{ borderRadius: 10 }} />),
                  actionsRender: () => null }}
                style={{ borderRadius: 0, color: "white", objectFit: "cover" }}
              />
            </center>}>
      <Space orientation="vertical" style={{ width: "100%" }}>
        <Flex orientation="vertical">
          <Flex justify={"space-between"} align={"center"}>
            <Paragraph ellipsis={{rows: 1, expandable: false, expanded: false}} style={{  fontSize: 16, marginBottom: 0, width: "75%" }} key={anilistData.id} copyable>{englishTitle}</Paragraph>
            <Tag color="volcano" variant={"outlined"}>{(anilistData as any).type} ({(anilistData as any).format})</Tag>
          </Flex>
          <Paragraph style={{ marginBottom: 0 }} type="secondary" ellipsis={{rows: 1, expandable: true}}>{nativeTitle}</Paragraph>
        </Flex>
        <Text style={{ color: '#ffffff73' }}>Episode: {result.episode ?? "?"}</Text>
        <Text style={{ color: '#ffffff73' }}>
          {formatTime(result.from)} - {formatTime(result.to)}
        </Text>
        <Flex align="center" gap="small">
          <span style={{ fontSize: '12px', whiteSpace: 'nowrap', color: '#ffffff73' }}>Match:</span>
          <Progress
            percent={percent}
            strokeColor={getColor(percent)}
            size="small"
            format={(p) => `${p}%`}
          />
        </Flex>
        <Space>
          <Tag color="purple" variant={"outlined"}>AniListID: {anilistData.id}</Tag>
          <Tag color="geekblue" variant={"outlined"}>MaLID: {(anilistData as any).idMal || "N/A"}</Tag>
        </Space>
      </Space>
    </Card>
  );
}

