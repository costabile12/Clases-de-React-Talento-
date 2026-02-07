import 'bootstrap/dist/css/bootstrap.min.css'
import { useStore } from './hook/useStore';
import { Container, Row, Col, Button, Stack} from 'react-bootstrap';
import { ArrowIcons } from './components/Icons';
import { LanguageSelector } from './components/LanguageSelector';
import { AUTO_LANGUAGE } from './constants';
import { SectionType } from './types.d';
import { TextArea } from './components/TextArea';



function App() {
  
  const {
    fromLanguage,
    setFromLanguage,
    toLanguage,
    setToLanguage,
    interchangeLanguages,
    fromText,
    result,
    setFromText,
    setResult,
    loading,
  } = useStore();

  return (
    <Container fluid>
      <h1 className="text-center">Google Translate</h1>
      <Row className="text-center">
        <Col>
          <Stack gap={2}>
            <LanguageSelector
              type={SectionType.From}
              value={fromLanguage}
              onChange={setFromLanguage}
            />

            <TextArea
              type={SectionType.From}
              value={fromText}
              onChange={setFromText}
            />
          </Stack>
        </Col>

        <Col xs="auto">
          <Button
            disabled={fromLanguage === AUTO_LANGUAGE}
            variant="link"
            onClick={interchangeLanguages}
          >
            <ArrowIcons />
          </Button>
        </Col>

        <Col>
          <Stack gap={2}>
            <LanguageSelector
              type={SectionType.To}
              value={toLanguage}
              onChange={setToLanguage}
            />

            <TextArea
              type={SectionType.To}
              value={result}
              onChange={setResult}
              loading={loading}
            />
          </Stack>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
