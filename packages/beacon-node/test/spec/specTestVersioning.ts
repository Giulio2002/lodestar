import {getBlsSpecTests, getEthereumConsensusSpecsTests} from "@lodestar/spec-test-util/downloadTests";

// WARNING! Don't move or rename this file !!!
//
// This file is used to generate the cache ID for spec tests download in Github Actions CI
// It's path is hardcoded in: `.github/workflows/test-spec.yml`
//
// The contents of this file MUST include the URL, version and target path, and nothing else.

export const ethereumConsensusSpecsTests = getEthereumConsensusSpecsTests();

export const blsSpecTests = getBlsSpecTests();
