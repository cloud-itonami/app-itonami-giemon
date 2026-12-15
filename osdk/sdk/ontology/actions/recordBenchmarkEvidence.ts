import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordBenchmarkEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    benchmarkId: {
      displayName: 'BenchmarkId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidencePath: {
      displayName: 'EvidencePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hermesProfile: {
      displayName: 'HermesProfile';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPassing: {
      displayName: 'IsPassing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    runTimestamp: {
      displayName: 'RunTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scoreValue: {
      displayName: 'ScoreValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or updates a simulation benchmark record with evidence path, score, and pass/fail status from a Hermes profile run.
   */
  export interface Params {
    readonly benchmarkId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidencePath: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hermesProfile: ActionParam.PrimitiveType<'string'>;

    readonly isPassing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly runTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scoreValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a simulation benchmark record with evidence path, score, and pass/fail status from a Hermes profile run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordBenchmarkEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordBenchmarkEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a simulation benchmark record with evidence path, score, and pass/fail status from a Hermes profile run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} benchmarkId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidencePath
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hermesProfile
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassing]
 * @param {ActionParam.PrimitiveType<"timestamp">} [runTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [scoreValue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordBenchmarkEvidence extends ActionDefinition<recordBenchmarkEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordBenchmarkEvidence';
    description: 'Creates or updates a simulation benchmark record with evidence path, score, and pass/fail status from a Hermes profile run.';
    displayName: 'Record Benchmark Evidence';
    modifiedEntities: {
      SimulationBenchmark: {
        created: true;
        modified: false;
      };
    };
    parameters: recordBenchmarkEvidence.ParamsDefinition;
    rid: 'ri.action.record-benchmark-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-benchmark-evidence';

    signatures: recordBenchmarkEvidence.Signatures;
  };
  apiName: 'recordBenchmarkEvidence';
  type: 'action';
  unsanitizedApiName: 'record-benchmark-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordBenchmarkEvidence: recordBenchmarkEvidence = {
  apiName: 'recordBenchmarkEvidence',
  type: 'action',
  unsanitizedApiName: 'record-benchmark-evidence',
  osdkMetadata: $osdkMetadata,
};
