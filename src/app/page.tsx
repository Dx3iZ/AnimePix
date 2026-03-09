"use client"

import { ConfigProvider, theme, Input, Space, Button, Row, Col, UploadProps, Typography, Image, Flex, Menu, MenuProps, Affix } from "antd";
import FilterToggle from "@/components/FilterToggle"
import ResultsList from "@/components/ResultsList"
import { TraceResponse, TraceResult } from "@/types/trace";
import { useState } from "react";
import axios from "axios";
import { GithubOutlined, SearchOutlined, UploadOutlined } from "@ant-design/icons";
import { filterResults } from "@/lib/filterResults";
import { Content, Header } from "antd/es/layout/layout";
import Dragger from "antd/es/upload/Dragger";

const { Text, Link } = Typography;

export default function Home() {
  const { darkAlgorithm } = theme;

  const [results, setResults] = useState<TraceResult[]>([])
  const [showFiltered, setShowFiltered] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  type MenuItem = Required<MenuProps>['items'][number];

  const items: MenuItem[] = [
    {
      label: (
        <Button color="default">
          <Link href="https://github.com/Dx3iZ" target="_blank" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontWeight: "normal", fontSize: 16 }}>
              <GithubOutlined /> Github
          </Link>
        </Button>
      ),
      key: 'github',
    }
  ];

  const filteredResults = results.filter((r) => {
    const genres = (typeof r.anilist === 'object' && r.anilist?.genres) || []
    const genreFilter = showFiltered || !genres.includes("Hentai")
    
    return genreFilter
  })

  const hentaiCount = results.reduce((count, r) => {
    const genres = (typeof r.anilist === 'object' && r.anilist?.genres) || []
    return count + (genres.includes("Hentai") ? 1 : 0)
  }, 0)

  const [imageUrl, setImageUrl] = useState("")

  const searchByUrl = async () => {
    if (!imageUrl) return;

    setLoading(true)
    setPreview(imageUrl)

    const res = await axios.get<TraceResponse>(
      `https://api.trace.moe/search?anilistInfo&url=${encodeURIComponent(imageUrl)}`
    )

    if (!res.data.result || res.data.result.length === 0) {
      setLoading(false)
      return
    }

    setResults(filterResults(res.data.result))
    setLoading(false)
  }

  const uploadProps: UploadProps = {
    pastable: true,
    beforeUpload: async (file: File) => {
      setLoading(true)
      setPreview(URL.createObjectURL(file))

      const formData = new FormData()
      formData.append("image", file)

      const res = await axios.post<TraceResponse>(
        "https://api.trace.moe/search?anilistInfo",
        formData
      )

      setResults(filterResults(res.data.result))
      setLoading(false)
      return false
    },
  }

  return (
    <ConfigProvider theme={{ algorithm: darkAlgorithm, token: {
        colorPrimary: '#642ab5',
        colorPrimaryText: '#ebd7fa',
      }, }}>
      <Header style={{ display: 'flex', alignItems: 'center', padding: "10px 20px 0px 20px" }}>
        <Menu
          mode="horizontal"
          items={items}
          style={{ flex: 1, minWidth: 0, padding: "20px 10px", border: "0px solid #2626266f", borderRadius: 15, backgroundColor: "transparent"}}
        />
      </Header>
      <Content style={{ margin: '24px 16px', padding: 30 }}>
      <Space orientation="vertical" style={{ width: "100%" }}>
        <Row gutter={[16, 16]} align="middle">
          <Col span={12} xs={24} md={24} lg={12}>
            <Flex align="center" gap="small" className="logoIcon" style={{ marginTop: "-80px"}}>
              <Image src="https://img.icons8.com/?size=240&id=RwIDIrubP0Fk&format=png" 
                draggable={false}
                preview={{ open: false }}
                width={80}
                alt="logo"/>
              <h1 className="title" style={{ marginBottom: 0 }}>AnimePix
                <div className="aurora">
                  <div className="aurora__item"></div>
                  <div className="aurora__item"></div>
                  <div className="aurora__item"></div>
                  <div className="aurora__item"></div>
                </div>
              </h1>
            </Flex>
            <Text type="secondary" style={{ marginTop: 0, fontSize: 14 }}><Text keyboard>BETA</Text> Anime prediction based on anime cutscene.</Text>
          </Col>
          <Col span={12} xs={24} md={24} lg={12}>
            <Space orientation="vertical" style={{ width: "100%", height: "100%" }} className="uploadSpace">
              <Row align="middle" justify="center" style={{ width: "100%" }}>
                <Col className="previewBox" span={10}>
                  {preview ? (
                    <Image
                      src={preview}
                      alt="preview"
                      width="100%"
                      height="100%"
                      style={{ objectFit: "cover", borderRadius: 12 }}
                      preview={false}
                    />
                  ) : (
                    <div className="placeholder" style={{ cursor: "pointer", userSelect: "none" }}>
                      Preview Image
                    </div>
                  )}
                </Col>
                <Col span={14} style={{ paddingLeft: 10 }}>
                  <Dragger
                    {...uploadProps}
                    maxCount={1}
                    showUploadList={false}
                    accept="image/*"
                    style={{ height: 200, width: "100%" }}
                  >
                    <div
                      style={{
                        height: 200,
                        width: "100%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <UploadOutlined />
                      Upload Image
                    </div>
                  </Dragger>
                </Col>
              </Row>
              <Input
                size="large"
                placeholder="Image URL"
                value={imageUrl}
                style={{ paddingTop: 10, paddingBottom: 10, paddingLeft: 20, paddingRight: 20 }}
                onChange={(e) => setImageUrl(e.target.value)}
              />

              <Row gutter={[8, 8]} align="middle">
                  <Col flex="1 1 auto">
                    <Button type="primary" icon={<SearchOutlined />} onClick={searchByUrl} style={{ width: "100%", paddingTop: 20, paddingBottom: 20 }}>
                      Search by URL
                    </Button>
                  </Col>
                  <Col flex="0 1 auto">
                    <FilterToggle showFiltered={showFiltered} setShowFiltered={setShowFiltered} hentaiCount={hentaiCount} />
                  </Col>
              </Row>
            </Space>
          </Col>
        </Row>

          <ResultsList results={filteredResults} loading={loading} />
        </Space>
      </Content>
    </ConfigProvider>
  )
}