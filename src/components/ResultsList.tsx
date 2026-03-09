"use client"

import { Row, Col, Skeleton, Card, Space, Flex } from "antd"
import { TraceResult } from "@/types/trace"
import ResultCard from "./ResultCard"

interface Props {
  results: TraceResult[]
  loading: boolean
}

export default function ResultsList({ results, loading }: Props) {
  if (!loading && (!results || results.length === 0)) return null

  return (
    <>
      <Row gutter={[12, 12]} style={{ marginTop: 30 }}>
        {loading ? (
          // Skeleton kartları göster
          Array.from({ length: 8 }).map((_, i) => (
            <Col key={i} xs={24} md={12} lg={6}>
              <Card
                hoverable
                size="small"
                style={{ padding: 0, borderRadius: 15, overflow: "hidden", height: "100%", width: '100%' }}
                cover={
                  <center className="resultImg" style={{ width: '100%' }}>
                    <Skeleton.Image 
                      active 
                      style={{ width: '100%', height: 200, borderRadius: 0, margin: 0 }} 
                    />
                  </center>
                }
              >
                <Space orientation="vertical" style={{ width: "100%" }} size={[2, 8]}>
                  <Flex orientation="vertical">
                    <Flex justify={"space-between"} align={"center"} style={{ alignItems: "true" }} gap={8}>
                      <Skeleton.Input active size="small" style={{ width: "100%", height: 20, flex: "1 1 auto" }} />
                      <Skeleton.Input active size="small" style={{ width: "50%", height: 20, flex: "0 1 auto" }} />
                    </Flex>
                    <Skeleton.Input active size="small" style={{ width: "80%", height: 16, marginTop: 8 }} />
                  </Flex>
                  
                  <Skeleton.Input active size="small" style={{ width: "20%", height: 14, marginTop: 20 }} />
                  <Skeleton.Input active size="small" style={{ width: "50%", height: 14 }} />
                  <Flex align="center" gap="small">
                    <Skeleton.Input active size="small" style={{ width: "100%", height: 8 }} />
                  </Flex>
                  
                  <Space orientation="horizontal">
                    <Skeleton.Input active size="small" style={{ width: 90, height: 20 }} />
                    <Skeleton.Input active size="small" style={{ width: 100, height: 20 }} />
                  </Space>
                </Space>
              </Card>
            </Col>
          ))
        ) : (
          // Normal kartları göster
          results.map((result, i) => (
            <Col key={i} xs={24} md={12} lg={6}>
              <ResultCard result={result} />
            </Col>
          ))
        )}
      </Row>
    </>
  )
}