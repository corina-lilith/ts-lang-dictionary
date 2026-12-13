import { Row, Col } from 'react-bootstrap';
import { Children } from 'react';
import type { ReactNode } from 'react';
//ReactNode is a type, but Children is an actual React utility. So we keep them separate

type WordGridProps = {
  children: ReactNode;
}

function WordGrid({ children }: WordGridProps) {
  return (
    <Row>
      {Children.map(children, (child) => {
        return (
          <Col
            xs={12}
            sm={6}
            md={4}
            lg={4}
            className="mb-4"
          >
            {child}
          </Col>
        );
      })}
    </Row>
  );
}


export default WordGrid;