import { expect, assert } from "chai";
import { should } from "chai";

should();

import { capitalizeText, createArray } from "../app.js";

describe("Testing capitalizeText Function", () => {


  it("should return a string", () => {
    const result = capitalizeText("iti");

    expect(result).to.be.a("string");
  });


  it("should capitalize input string", () => {
    const result = capitalizeText("iti");

    expect(result).to.equal("ITI");
  });


  it("should throw TypeError when input is number", () => {

    expect(() => {
      capitalizeText(12);
    }).to.throw(TypeError, "parameter should be string");

  });


  it("should not equal hello", () => {

    const result = capitalizeText("iti");

    expect(result).to.not.equal("hello");
  });

});

describe("Testing createArray Function", () => {


  it("should return array", () => {

    const result = createArray(3);

    expect(result).to.be.an("array");
  });


  it("should return array of length 3 and include 1", () => {

    const result = createArray(3);

    expect(result.length).to.equal(3);

    expect(result).to.include(1);
  });

});