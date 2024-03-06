import expect from './expect.js';

import SchemaValidator from 'xsd-schema-validator';

import {
  readFile
} from './helper.js';

const XSD = 'test/fixtures/xsd/ALL.xsd';


export function fromFile(moddle, file) {
  return fromFilePart(moddle, file, 'bpmn:Definitions');
}

export function fromFilePart(moddle, file, type) {
  const fileContents = readFile(file);

  return moddle.fromXML(fileContents, type);
}

export function toXML(element, opts) {
  return element.$model.toXML(element, opts);
}

export async function validate(xml) {

  if (!xml) {
    throw new Error('XML is not defined');
  }

  const result = await SchemaValidator.validateXML(xml, XSD);

  expect(result.valid).to.be.true;
}