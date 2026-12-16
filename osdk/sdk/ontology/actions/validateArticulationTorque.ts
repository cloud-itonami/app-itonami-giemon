import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateArticulationTorque {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    endEffectorPosition: {
      displayName: 'EndEffectorPosition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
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
    isTorqueValid: {
      displayName: 'IsTorqueValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jointAngles: {
      displayName: 'JointAngles';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    peakTorqueNm: {
      displayName: 'PeakTorqueNm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validatedAt: {
      displayName: 'ValidatedAt';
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
   * Run forward kinematics and torque validation on a kinematics record, computing peakTorqueNm, setting isTorqueValid, and stamping validatedAt.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endEffectorPosition: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTorqueValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jointAngles: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly peakTorqueNm: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run forward kinematics and torque validation on a kinematics record, computing peakTorqueNm, setting isTorqueValid, and stamping validatedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateArticulationTorque.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateArticulationTorque.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run forward kinematics and torque validation on a kinematics record, computing peakTorqueNm, setting isTorqueValid, and stamping validatedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endEffectorPosition
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTorqueValid]
 * @param {ActionParam.PrimitiveType<"string">} jointAngles
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} peakTorqueNm
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateArticulationTorque extends ActionDefinition<validateArticulationTorque.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateArticulationTorque';
    description: 'Run forward kinematics and torque validation on a kinematics record, computing peakTorqueNm, setting isTorqueValid, and stamping validatedAt.';
    displayName: 'Validate Articulation Torque';
    modifiedEntities: {
      ArticulationKinematics: {
        created: true;
        modified: false;
      };
    };
    parameters: validateArticulationTorque.ParamsDefinition;
    rid: 'ri.action.validate-articulation-torque';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-articulation-torque';

    signatures: validateArticulationTorque.Signatures;
  };
  apiName: 'validateArticulationTorque';
  type: 'action';
  unsanitizedApiName: 'validate-articulation-torque';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateArticulationTorque: validateArticulationTorque = {
  apiName: 'validateArticulationTorque',
  type: 'action',
  unsanitizedApiName: 'validate-articulation-torque',
  osdkMetadata: $osdkMetadata,
};
