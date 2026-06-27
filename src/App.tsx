import { useState } from 'react'
import { Alert, AutoComplete, Button, Card, Col, Divider, Form, Row, Statistic, Typography } from 'antd'
import { EnvironmentOutlined, SearchOutlined } from '@ant-design/icons'
import { useWeather } from './hooks/useWeather'
import { useCitySuggestions } from './hooks/useCitySuggestions'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [city, setCity] = useState('')

  const { data, loading, error } = useWeather(city)
  const suggestions = useCitySuggestions(input)

  function search(value: string) {
    const trimmed = value.trim()
    if (trimmed) setCity(trimmed)
  }

  return (
    <div className="page">
      <div className="container">
        <Typography.Title level={2} className="app-title">
          Weather App
        </Typography.Title>

        <Form onFinish={() => search(input)} layout="inline" className="search-form">
          <Form.Item style={{ flex: 1, marginInlineEnd: 0 }}>
            <AutoComplete
              value={input}
              options={suggestions}
              onChange={setInput}
              onSelect={(value: string) => {
                setInput(value)
                search(value)
              }}
              placeholder="Search city..."
              style={{ width: '100%' }}
            />
          </Form.Item>
          <Form.Item style={{ marginInlineEnd: 0 }}>
            <Button type="primary" htmlType="submit" loading={loading} icon={<SearchOutlined />}>
              Search
            </Button>
          </Form.Item>
        </Form>

        {error && (
          <Alert
            type="error"
            message={error.message}
            description={error.description}
            showIcon
            style={{ marginTop: 16 }}
          />
        )}

        {data && (
          <Card className="weather-card">
            <div className="weather-header">
              <div>
                <Typography.Title level={3} style={{ margin: 0 }}>
                  <EnvironmentOutlined style={{ marginRight: 8 }} />
                  {data.city}, {data.country}
                </Typography.Title>
                <Typography.Text type="secondary" style={{ textTransform: 'capitalize' }}>
                  {data.description}
                </Typography.Text>
              </div>
              <img
                src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
                alt={data.description}
                width={64}
                height={64}
              />
            </div>

            <Typography.Title level={1} className="temp">
              {data.temp}°C
            </Typography.Title>

            <Divider />

            <Row gutter={16}>
              <Col span={8}>
                <Statistic title="Feels like" value={data.feelsLike} suffix="°C" />
              </Col>
              <Col span={8}>
                <Statistic title="Humidity" value={data.humidity} suffix="%" />
              </Col>
              <Col span={8}>
                <Statistic title="Wind" value={data.windSpeed} suffix="m/s" />
              </Col>
            </Row>
          </Card>
        )}
      </div>
    </div>
  )
}

export default App
