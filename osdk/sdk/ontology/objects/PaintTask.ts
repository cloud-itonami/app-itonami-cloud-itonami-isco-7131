import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PaintingCrewMember } from './PaintingCrewMember.js';
import type { JobSite } from './JobSite.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type { PaintCrewGovernorPolicy } from './PaintCrewGovernorPolicy.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PaintTask {
  export type PropertyKeys =
    | 'createdAt'
    | 'createdTimestamp'
    | 'egressPermitted'
    | 'estimatedDurationHours'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorDecision'
    | 'requiresApproval'
    | 'taskDescription'
    | 'taskId'
    | 'taskStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedTasks: PaintingCrewMember.ObjectSet;
    readonly governedTasks: PaintCrewGovernorPolicy.ObjectSet;
    readonly siteTasks: JobSite.ObjectSet;
    readonly taskLedgerEntries: AuditLedgerEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedTimestamp'
     */
    readonly createdTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationHours'
     */
    readonly estimatedDurationHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorDecision'
     */
    readonly governorDecision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresApproval'
     */
    readonly requiresApproval: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskDescription'
     */
    readonly taskDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskId'
     */
    readonly taskId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TaskStatus'
     */
    readonly taskStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PaintTask, PaintTask.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PaintTask.Props = keyof PaintTask.Props,
  > = $Osdk.Instance<PaintTask, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PaintTask.Props = keyof PaintTask.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PaintTask extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PaintTask';
  primaryKeyApiName: 'taskId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PaintTask.ObjectSet;
    props: PaintTask.Props;
    linksType: PaintTask.Links;
    strictProps: PaintTask.StrictProps;
    requiredProps: 'taskId';
    apiName: 'PaintTask';
    description: 'A discrete painting assignment within a job site, governed by the actor pipeline (intake → advise → govern → decide → commit).';
    displayName: 'Paint Task';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedTasks: $ObjectMetadata.Link<PaintingCrewMember, true>;
      governedTasks: $ObjectMetadata.Link<PaintCrewGovernorPolicy, true>;
      siteTasks: $ObjectMetadata.Link<JobSite, true>;
      taskLedgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'taskId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedTimestamp'
       */
      createdTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationHours'
       */
      estimatedDurationHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorDecision'
       */
      governorDecision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresApproval'
       */
      requiresApproval: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskDescription'
       */
      taskDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskId'
       */
      taskId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskStatus'
       */
      taskStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PaintTask';
    status: 'ACTIVE';
    titleProperty: 'taskId';
    type: 'object';
    visibility: undefined;
  };
}

export const PaintTask = {
  type: 'object',
  apiName: 'PaintTask',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'taskId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PaintTask',
  },
} satisfies PaintTask & { internalDoNotUseMetadata: { rid: string } } as PaintTask;
