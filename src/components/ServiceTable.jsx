import React from 'react';
import Table from 'react-bootstrap/Table';

const ServiceTable = () => {
  return (
     <Table responsive="sm">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>description</th>
          <th>price</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Dog Grooming</td>
          <td>"Full  Groom Package"</td>
          <td>Dog: 500</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Cat Grooming</td>
          <td>"Full  Groom Package"</td>
          <td>Cat: 500</td>
        </tr>
      </tbody>
    </Table>
  );
}

export default ServiceTable;